export const lightColors = {

  // Shopping and cart colors
  shoppingTitle: "#080808",
  shoppingText: "#111111",
  shoppingIntroText: "#101010",
  shoppingDescription: "#303030",
  shoppingQuantityIcon: "#222222",
  shoppingQuantityBackground: "#E3E1E1",
  strongText: "#000000",
  transparent: "transparent",

  background: "#F6F4EF",
  primary: "#155941",
  primarySoft: "#597F70",
  text: "#1F1F1F",
  textMuted: "#686868",
  border: "#050505",
  link: "#1E1B8B",
  white: "#FFFFFF",
  black: "#000000",
  card: "#FFFFFF",
  streak: "#354F19",
  streakCardBackground: "#354F19",
  streakProgress: "#8BC63F",
  incomplete: "#A5A5A5",
  onboardingInactive: "#828282",
  secondaryButton: "#263F73",
  highlight: "#E6F2D8",
  avatarBackground: "#42B5E5",
  productBackground: "#DDE8D2",
  heart: "#A83E2D",
  danger: "#D32F2F",
  controlBackground: "#E3E0E0",
  sustainableSelected: "#DCEAB9",
  sustainableBorder: "#17694C",
  detailBackground: "#F8F8F8",
  recyclingCard: "#195B47",
  recyclingButton: "#2D466B",
  recyclingOverlay: "#00000066",
  recyclingSuccessCircle: "#85BCAA",
  recyclingModalBackground: "#FFFFFF",
  recyclingPointsBackground: "#195B47",
  recyclingPointsOverlay: "#00000059",
  recyclingPointsFrame: "#F3F8EF",
  rankingCard: "#B6DE8D",
  rankingText: "#176149",
  rankingTrophy: "#8B5A00",
  rankingProgressBackground: "#438400",
  rankingProgress: "#0D2014",

  // Standard button colors
  buttonPrimary: "#155941",
  buttonSecondary: "#DCEAB9",
  buttonPrimaryText: "#FFFFFF",
  buttonSecondaryText: "#155941",

  // Navigation colors
  navigationBackground: "#AFC99F",
  navigationActive: "#FFFFFF",
  navigationIcon: "#155941",

  // Impact cards
  impactUserCard: "#D0E8B3",
  impactGroupCard: "#BCCBDD",
  impactTitle: "#175B46",
  impactText: "#000000",

  // Additional semantic colors
  cartBadge: "#4A2810",
  successText: "#175B46",
  onRecyclingCard: "#FFFFFF",
    // Home colors
  homeText: "#000000",
  homeStreak: "#C93624",
  homePoints: "#176149",
  homeProductCard: "#87BBA9",
  homeProductImage: "#B8D8B1",
  homeProductButton: "#176149",

  // Alternative navigation colors
  homeNavigationBackground: "#A7C99A",
  homeNavigationInactiveIcon: "#202020",

  // Google button colors
  googleButtonBackground: "#FFFFFF",
  googleButtonText: "#1F1F1F",
  googleButtonBorder: "#7A7A7A",

};

export type AppColors = {
  [Key in keyof typeof lightColors]: string;
};

export const darkColors: AppColors = {

  // Shopping and cart colors
  shoppingTitle: "#F6F4EF",
  shoppingText: "#F6F4EF",
  shoppingIntroText: "#F6F4EF",
  shoppingDescription: "#B8C4BD",
  shoppingQuantityIcon: "#F6F4EF",
  shoppingQuantityBackground: "#35473D",
  strongText: "#F6F4EF",
  transparent: "transparent",

  background: "#141E19",
  primary: "#B6DE8D",
  primarySoft: "#85BCAA",
  text: "#F6F4EF",
  textMuted: "#B8C4BD",
  border: "#819487",
  link: "#A8BFFF",
  white: "#FFFFFF",
  black: "#000000",
  card: "#24342B",
  streak: "#C0DE9E",
  streakCardBackground: "#304638",
  streakProgress: "#B6DE8D",
  incomplete: "#A8B5AD",
  onboardingInactive: "#A8B5AD",
  secondaryButton: "#344E73",
  highlight: "#304638",
  avatarBackground: "#286582",
  productBackground: "#304638",
  heart: "#F08E7E",
  danger: "#FF8585",
  controlBackground: "#35473D",
  sustainableSelected: "#354F39",
  sustainableBorder: "#85BCAA",
  detailBackground: "#24342B",
  recyclingCard: "#234E3C",
  recyclingButton: "#344E73",
  recyclingOverlay: "#00000099",
  recyclingSuccessCircle: "#85BCAA",
  recyclingModalBackground: "#24342B",
  recyclingPointsBackground: "#234E3C",
  recyclingPointsOverlay: "#00000099",
  recyclingPointsFrame: "#304638",
  rankingCard: "#304638",
  rankingText: "#B6DE8D",
  rankingTrophy: "#FFD166",
  rankingProgressBackground: "#819487",
  rankingProgress: "#F5FFE8",

  // Standard button colors
  buttonPrimary: "#155941",
  buttonSecondary: "#DCEAB9",
  buttonPrimaryText: "#FFFFFF",
  buttonSecondaryText: "#155941",

  // Navigation colors
  navigationBackground: "#24342B",
  navigationActive: "#405648",
  navigationIcon: "#B6DE8D",

  // Impact cards
  impactUserCard: "#304638",
  impactGroupCard: "#293D50",
  impactTitle: "#B6DE8D",
  impactText: "#F6F4EF",

  // Additional semantic colors
  cartBadge: "#704A30",
  successText: "#85BCAA",
  onRecyclingCard: "#FFFFFF",
    // Home colors
  homeText: "#F6F4EF",
  homeStreak: "#FF9585",
  homePoints: "#B6DE8D",
  homeProductCard: "#29483E",
  homeProductImage: "#3A5848",
  homeProductButton: "#155941",

  // Alternative navigation colors
  homeNavigationBackground: "#24342B",
  homeNavigationInactiveIcon: "#B8C4BD",

  // Google button colors
  googleButtonBackground: "#FFFFFF",
  googleButtonText: "#1F1F1F",
  googleButtonBorder: "#7A7A7A",
};