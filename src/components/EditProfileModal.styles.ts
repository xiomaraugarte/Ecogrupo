import type { AppTheme } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: theme.colors.recyclingOverlay,
    },
    scrollContent: {
      flexGrow: 1,
      justifyContent: "center",
      padding: theme.spacing.lg,
    },
    modal: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.radius.md,
      padding: theme.spacing.lg,
      gap: theme.spacing.md,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    closeButton: {
      minWidth: 48,
      minHeight: 48,
      alignItems: "center",
      justifyContent: "center",
    },
    title: {
      fontSize: theme.text.title,
      fontWeight: "700",
      color: theme.colors.text,
    },
    photoContainer: {
      alignSelf: "center",
      position: "relative",
      minWidth: 48,
      minHeight: 48,
    },
    avatar: {
      width: 110,
      height: 110,
      borderRadius: 55,
      backgroundColor: theme.colors.avatarBackground,
    },
    camera: {
      position: "absolute",
      right: 0,
      bottom: 0,
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: theme.colors.buttonPrimary,
      alignItems: "center",
      justifyContent: "center",
    },
    changePhotoButton: {
      minWidth: 48,
      minHeight: 48,
      alignItems: "center",
      justifyContent: "center",
    },
    changePhoto: {
      textAlign: "center",
      fontSize: theme.text.body,
      fontWeight: "600",
      color: theme.colors.primary,
    },
    field: {
      gap: theme.spacing.sm,
    },
    label: {
      fontSize: theme.text.body,
      fontWeight: "600",
      color: theme.colors.text,
    },
    input: {
      minHeight: 48,
      borderWidth: 1,
      borderColor: theme.colors.primarySoft,
      borderRadius: theme.button.borderRadius,
      paddingHorizontal: theme.spacing.md,
      color: theme.colors.text,
      fontSize: theme.text.body,
    },
    saveButton: {
      backgroundColor: theme.colors.buttonPrimary,
      minWidth: 48,
      minHeight: Math.max(48, theme.button.minHeight),
      borderRadius: theme.button.borderRadius,
      justifyContent: "center",
      alignItems: "center",
      marginTop: theme.spacing.sm,
    },
    saveText: {
      color: theme.colors.buttonPrimaryText,
      fontSize: theme.button.fontSize,
      fontWeight: theme.button.fontWeight,
    },
    cancelButton: {
      backgroundColor: theme.colors.buttonSecondary,
      minWidth: 48,
      minHeight: Math.max(48, theme.button.minHeight),
      borderRadius: theme.button.borderRadius,
      justifyContent: "center",
      alignItems: "center",
    },
    cancelText: {
      color: theme.colors.buttonSecondaryText,
      fontSize: theme.button.fontSize,
      fontWeight: theme.button.fontWeight,
    },
  });
