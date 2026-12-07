import type { AppColors } from '@/constants/colors';
import { useAppTheme } from '@/hooks/useAppTheme';
import { StyleSheet, Text, View } from 'react-native';

export default function CartBadge() {
    const { colors } = useAppTheme();
    const styles = createStyles(colors);
    return (
        <View style={styles.badgeContainer}>
            <View style={styles.badge}>
                <Text style={styles.badgeText}>Retiro en el local</Text>
            </View>
        </View>
    );
}

const createStyles = (colors: AppColors) => StyleSheet.create({
    badgeContainer: {
        alignItems: 'center',
        marginVertical: 14,
    },
    badge: {
        backgroundColor: colors.cartBadge,
        paddingVertical: 6,
        paddingHorizontal: 24,
        borderRadius: 20,
    },
    badgeText: {
        color: colors.white,
        fontSize: 14,
        fontWeight: '500',
    },
});
