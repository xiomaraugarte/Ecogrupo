import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { AppColors } from "@/constants/colors";
import { useAppTheme } from "@/hooks/useAppTheme";
import Login from "./Login";

export default function Index() {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);
  return (
    <SafeAreaView style={styles.screen}>
      {/* <Login /> */}
      <Login />
    </SafeAreaView>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: 20,
    gap: 16,
  },
});
