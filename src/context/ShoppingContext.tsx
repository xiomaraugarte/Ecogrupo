import {
  createContext,
  ReactNode,
  useContext,
  useState,
  useRef,
} from 'react';

import { useRecycling } from '@/context/RecyclingContext';
import type { CartItem } from '@/components/CartItemList';
import { shoppingProducts } from '@/data/shoppingProducts';
import { sustainableProducts } from '@/data/sustainableProducts';

type Category = 'family' | 'home';
type Quantities = Record<string, number>;

type Order = {
  items: CartItem[];
  totalPoints: number;
  totalPrice: number;
};

interface ShoppingState {
  lastOrder: Order | null;
  isCheckingOut: boolean;
  confirmOrder: () => Promise<void>;
  quantities: Quantities;
  category: Category;
  setCategory: (value: Category) => void;
  increase: (id: string) => void;
  decrease: (id: string) => void;
  remove: (id: string) => void;
  clearCart: () => void;
  items: CartItem[];
  totalPoints: number;
  totalPrice: number;
  totalProducts: number;
}

const ShoppingContext = createContext<ShoppingState | null>(null);

const allProducts = [
  ...shoppingProducts,
  ...sustainableProducts.map(product => ({
    ...product,
    points: 0,
  })),
];

function getOrder(quantities: Quantities): Order {
  const items: CartItem[] = allProducts
    .filter(product => (quantities[product.id] || 0) > 0)
    .map(product => ({
      id: product.id,
      name: product.name,
      price: product.price,
      points: product.points,
      quantity: quantities[product.id],
      image: product.image,
    }));

  return {
    items,
    totalPrice: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    totalPoints: items.reduce((sum, item) => sum + item.points * item.quantity, 0),
  };
}

export function ShoppingProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [quantities, setQuantities] = useState<Quantities>({});
  const [category, setCategory] = useState<Category>('family');
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const quantitiesRef = useRef<Quantities>({});
  const checkoutRef = useRef(false);
  const { spendPoints } = useRecycling();

  const updateQuantities = (next: Quantities) => {
    quantitiesRef.current = next;
    setQuantities(next);
  };

  const increase = (id: string) => {
    if (checkoutRef.current) return;
    const previous = quantitiesRef.current;
    updateQuantities({ ...previous, [id]: (previous[id] || 0) + 1 });
  };

  const decrease = (id: string) => {
    if (checkoutRef.current) return;
    const previous = quantitiesRef.current;
    updateQuantities({ ...previous, [id]: Math.max(0, (previous[id] || 0) - 1) });
  };

  const remove = (id: string) => {
    if (checkoutRef.current) return;
    updateQuantities({ ...quantitiesRef.current, [id]: 0 });
  };

  const clearCart = () => {
    if (!checkoutRef.current) updateQuantities({});
  };

  const confirmOrder = async () => {
    if (checkoutRef.current) {
      throw new Error('Ya hay un pedido en proceso.');
    }

    const order = getOrder(quantitiesRef.current);
    if (order.items.length === 0) {
      throw new Error('Tu carrito está vacío.');
    }

    checkoutRef.current = true;
    setIsCheckingOut(true);

    try {
      await spendPoints(order.totalPoints);
      setLastOrder(order);
      updateQuantities({});
    } finally {
      checkoutRef.current = false;
      setIsCheckingOut(false);
    }
  };

  const { items, totalPrice, totalPoints } = getOrder(quantities);
  const totalProducts = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <ShoppingContext.Provider
      value={{
        lastOrder,
        isCheckingOut,
        confirmOrder,
        quantities,
        category,
        setCategory,
        increase,
        decrease,
        remove,
        clearCart,
        items,
        totalPoints,
        totalPrice,
        totalProducts,
      }}
    >
      {children}
    </ShoppingContext.Provider>
  );
}

export function useShopping() {
  const context = useContext(ShoppingContext);

  if (!context) {
    throw new Error(
      'useShopping debe utilizarse dentro de ShoppingProvider'
    );
  }

  return context;
}