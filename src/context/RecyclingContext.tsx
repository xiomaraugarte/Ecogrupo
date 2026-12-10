import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AppState } from "react-native";
import { afterRecycling } from "@/services/notifications";

import {
  INITIAL_USER,
  getTodayDate,
  loadFriends,
  loadPointsLog,
  savePointsLog,
  type Friend,
  type PointsEntry,
} from "@/storage/data";

import {
  calculateBalance,
  calculateStreak,
  parseRecyclingCode,
  type RecyclingWeek,
} from "@/storage/recycling";

type RecyclingResult = {
  points: number;
  streak: number;
  activatedWeek: boolean;
};

type RecyclingContextType = {
  points: number;
  streak: number;
  weeks: RecyclingWeek[];
  recycledThisWeek: boolean;
  friends: Friend[];
  isLoaded: boolean;
  registerRecycling: (code: string) => Promise<RecyclingResult>;
  spendPoints: (amount: number) => Promise<void>;
  refreshFriends: () => Promise<void>;
};

const RecyclingContext = createContext<RecyclingContextType | null>(null);
const userId = INITIAL_USER.id;

function getUserEntries(entries: PointsEntry[]) {
  return entries.filter((entry) => entry.userId === userId);
}

export function RecyclingProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<PointsEntry[]>([]);
  const [friends, setFriends] = useState<Friend[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [today, setToday] = useState(getTodayDate);

  const entriesRef = useRef<PointsEntry[]>([]);
  const busyRef = useRef(false);

  const userEntries = getUserEntries(entries);
  const points = calculateBalance(userEntries);
  const { streak, weeks, recycledThisWeek } = calculateStreak(
    userEntries,
    today,
  );

  const refreshFriends = async () => {
    setFriends(await loadFriends());
  };

  useEffect(() => {
    let active = true;

    const loadData = async () => {
      try {
        const [savedEntries, savedFriends] = await Promise.all([
          loadPointsLog(),
          loadFriends(),
        ]);

        if (!active) return;

        entriesRef.current = savedEntries;
        setEntries(savedEntries);
        setFriends(savedFriends);
        setIsLoaded(true);
      } catch (error) {
        console.error("Error loading recycling data:", error);
      }
    };

    loadData();

    const refreshDate = () => setToday(getTodayDate());
    const timer = setInterval(refreshDate, 60000);

    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") refreshDate();
    });

    return () => {
      active = false;
      clearInterval(timer);
      subscription.remove();
    };
  }, []);

  const beginOperation = () => {
    if (!isLoaded) {
      throw new Error("No se pudieron cargar tus datos. Inténtalo nuevamente.");
    }

    if (busyRef.current) {
      throw new Error("Hay una operación en proceso.");
    }

    busyRef.current = true;
  };

  const persistEntries = async (nextEntries: PointsEntry[]) => {
    await savePointsLog(nextEntries);
    entriesRef.current = nextEntries;
    setEntries(nextEntries);
  };

  const registerRecycling = async (value: string): Promise<RecyclingResult> => {
    beginOperation();

    try {
      const code = parseRecyclingCode(value);
      const currentEntries = entriesRef.current;
      const date = getTodayDate();

      if (currentEntries.some((entry) => entry.id === code.id)) {
        throw new Error("Este código ya fue registrado.");
      }

      const previousStats = calculateStreak(
        getUserEntries(currentEntries),
        date,
      );

      const newEntry: PointsEntry = {
        id: code.id,
        userId,
        points: code.points,
        date,
      };

      const nextEntries = [...currentEntries, newEntry];

      await persistEntries(nextEntries);
      setToday(date);

      const nextStats = calculateStreak(getUserEntries(nextEntries), date);
      void afterRecycling(code.points, !previousStats.recycledThisWeek)
        .catch(error => console.warn("Notification error:", error));

      return {
        points: code.points,
        streak: nextStats.streak,
        activatedWeek: !previousStats.recycledThisWeek,
      };
    } finally {
      busyRef.current = false;
    }
  };

  const spendPoints = async (amount: number) => {
    beginOperation();

    try {
      if (!Number.isSafeInteger(amount) || amount < 0) {
        throw new Error("Cantidad de puntos inválida.");
      }

      const currentEntries = entriesRef.current;
      const balance = calculateBalance(getUserEntries(currentEntries));

      if (amount > balance) {
        throw new Error("No tienes suficientes puntos para este canje.");
      }

      if (amount === 0) return;

      const newEntry: PointsEntry = {
        id: `redeem:${Date.now()}:${currentEntries.length}`,
        userId,
        points: -amount,
        date: getTodayDate(),
      };

      await persistEntries([...currentEntries, newEntry]);
    } finally {
      busyRef.current = false;
    }
  };

  return (
    <RecyclingContext.Provider
      value={{
        points,
        streak,
        weeks,
        recycledThisWeek,
        friends,
        isLoaded,
        registerRecycling,
        spendPoints,
        refreshFriends,
      }}
    >
      {children}
    </RecyclingContext.Provider>
  );
}

export function useRecycling() {
  const context = useContext(RecyclingContext);

  if (!context) {
    throw new Error("useRecycling must be used within RecyclingProvider");
  }

  return context;
}
