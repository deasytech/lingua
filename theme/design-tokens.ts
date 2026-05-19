export const colors = {
  brand: {
    purple: "#6C4EF5",
    deepPurple: "#5B3BF6",
    blue: "#4D8BFF",
    green: "#21C16B",
  },
  semantic: {
    success: "#21C16B",
    warning: "#FFC800",
    streak: "#FF8A00",
    error: "#FF4D4F",
    info: "#4D8BFF",
  },
  neutral: {
    textPrimary: "#0D132B",
    textSecondary: "#6B7280",
    border: "#E5E7EB",
    surface: "#F6F7FB",
    background: "#FFFFFF",
  },
} as const;

export const fontFamilies = {
  regular: "Poppins-Regular",
  medium: "Poppins-Medium",
  semiBold: "Poppins-SemiBold",
  bold: "Poppins-Bold",
} as const;

export const typography = {
  h1: {
    label: "Page / Screen Title",
    size: 32,
    lineHeight: 38,
    fontFamily: fontFamilies.bold,
  },
  h2: {
    label: "Section Title",
    size: 24,
    lineHeight: 31,
    fontFamily: fontFamilies.semiBold,
  },
  h3: {
    label: "Card / Module Title",
    size: 20,
    lineHeight: 26,
    fontFamily: fontFamilies.semiBold,
  },
  h4: {
    label: "Subheading",
    size: 16,
    lineHeight: 22,
    fontFamily: fontFamilies.medium,
  },
  bodyLarge: {
    label: "Important content",
    size: 16,
    lineHeight: 26,
    fontFamily: fontFamilies.regular,
  },
  bodyMedium: {
    label: "Body text",
    size: 14,
    lineHeight: 22,
    fontFamily: fontFamilies.regular,
  },
  bodySmall: {
    label: "Supporting text",
    size: 13,
    lineHeight: 21,
    fontFamily: fontFamilies.regular,
  },
  caption: {
    label: "Labels, meta text",
    size: 11,
    lineHeight: 15,
    fontFamily: fontFamilies.regular,
  },
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 20,
  xl: 24,
} as const;

