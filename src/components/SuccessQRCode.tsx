import type { AppColors } from '@/constants/colors';
import { useAppTheme } from '@/hooks/useAppTheme';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function SuccessQRCode() {
    const { colors } = useAppTheme();
    const styles = createStyles(colors);
    return (
        <View style={styles.container}>
            <Text style={styles.qrTitle}>Recoge escaneando este código</Text>
            <Image
                source={require('@/assets/images/qr-code.png')}
                style={styles.qrImage}
                resizeMode="contain"
            />
        </View>
    );
}

const createStyles = (colors: AppColors) => StyleSheet.create({
    container: {
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 30,
    },
    qrTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.strongText,
        textAlign: 'center',
        marginBottom: 12,
    },
    qrImage: {
        backgroundColor: colors.white,
        width: 200,
        height: 200,
    },
});
