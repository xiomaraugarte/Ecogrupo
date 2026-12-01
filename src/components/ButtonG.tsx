import { Image, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { theme } from '../constants/theme';

interface ButtonGProps {
    onPress?: () => void;
}

export default function ButtonG({ onPress }: ButtonGProps) {
    return (
        <TouchableOpacity
            style={styles.button}
            activeOpacity={0.7}
            onPress={onPress}
            accessibilityRole="button"
        >
            <Image
                source={require('../../assets/images/Google.jpg')}
                style={styles.img}
                resizeMode="contain"
            />

            <Text style={styles.buttonText}>Google</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        backgroundColor: theme.colors.white,
        borderColor: theme.colors.textMuted,
        borderWidth: 1,
        minHeight: theme.button.minHeight,
        borderRadius: theme.button.borderRadius,
        paddingVertical: theme.button.paddingVertical,
        paddingHorizontal: theme.button.paddingHorizontal,
    },

    buttonText: {
        fontSize: theme.button.fontSize,
        fontWeight: theme.button.fontWeight,
        color: theme.colors.text,
    },

    img: {
        width: 24,
        height: 24,
    },
});