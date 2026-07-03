import { Platform } from "react-native";

export const colors = {
  background: "#F9FAFB",     // Gray 50
  surface: "#FFFFFF",        // White
  surfaceElevated: "#F4F4F5",// Zinc 100
  surfaceSoft: "#E4E4E7",    // Zinc 200
  text: "#18181B",           // Zinc 900
  textMuted: "#71717A",      // Zinc 500
  textFaint: "#A1A1AA",      // Zinc 400
  border: "#E4E4E7",         // Zinc 200
  accent: "#10b981",         // Emerald
  accentBlue: "#3b82f6",     // Blue
  danger: "#EF4444",         // Red
  warning: "#F59E0B",        // Amber
  route: "#3b82f6",          // Blue
  overlay: "rgba(255,255,255,0.8)",
  lightCard: "#FFFFFF"
};

export const typography = {
  family: Platform.select({
    ios: "Inter",
    android: "Inter",
    default: "System"
  }),
  title: 30,
  heading: 22,
  body: 16,
  label: 13,
  tiny: 11
};

export const spacing = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32
};

export const radii = {
  sm: 8,
  md: 14,
  lg: 22,
  pill: 999
};

export const shadow = {
  shadowColor: "#000",
  shadowOpacity: 0.05,       // Softened for light mode
  shadowRadius: 8,
  shadowOffset: { width: 0, height: 2 },
  elevation: 2               // Reduced for light mode
};