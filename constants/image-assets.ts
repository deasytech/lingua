import type { ImageSourcePropType } from "react-native";

export const imageAssets = {
  appIcon: require("@/assets/images/icon.png"),
  splashIcon: require("@/assets/images/splash-icon.png"),
  favicon: require("@/assets/images/favicon.png"),

  androidIconBackground: require("@/assets/images/android-icon-background.png"),
  androidIconForeground: require("@/assets/images/android-icon-foreground.png"),
  androidIconMonochrome: require("@/assets/images/android-icon-monochrome.png"),

  mascotLogo: require("@/assets/images/moscot-logo.png"),
  mascotWelcome: require("@/assets/images/mascot-welcome.png"),
  mascotAuth: require("@/assets/images/mascot-auth.png"),

  earth: require("@/assets/images/earth.png"),
  palace: require("@/assets/images/palace.png"),
  streakFire: require("@/assets/images/streak-fire.png"),
  treasure: require("@/assets/images/treasure.png"),

  reactLogo: require("@/assets/images/react-logo.png"),
  reactLogo2x: require("@/assets/images/react-logo@2x.png"),
  reactLogo3x: require("@/assets/images/react-logo@3x.png"),
  partialReactLogo: require("@/assets/images/partial-react-logo.png"),
} as const satisfies Record<string, ImageSourcePropType>;

export type ImageAssetName = keyof typeof imageAssets;

