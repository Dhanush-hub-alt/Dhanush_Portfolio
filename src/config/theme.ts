export const BRAND_PALETTE = {
  warmIvory: "#EEEBDD",
  crimsonRed: "#CE1212",
  deepBurgundy: "#810000",
  charcoalBlack: "#1B1717",
} as const;

export const THEME_COLORS = {
  light: {
    mainBackground: "#EEEBDD",
    secondaryBackground: "#E8DFD4",
    cardSurface: "#F8F5EC",
    primaryBrand: "#CE1212",
    secondaryBrand: "#810000",
    primaryText: "#1B1717",
    secondaryText: "#665B56",
    accentText: "#810000",
    border: "#D8D0C3",
    primaryHover: "#AA0F0F",
    buttonForeground: "#FFFFFF",
    softAccentBackground: "#F2DFD9",
    focusIndicator: "#810000",
  },
  dark: {
    mainBackground: "#1B1717",
    secondaryBackground: "#211C1C",
    cardSurface: "#252020",
    primaryBrand: "#CE1212",
    secondaryBrand: "#810000",
    primaryText: "#EEEBDD",
    secondaryText: "#BDB5AD",
    accentText: "#FF6868",
    border: "#403232",
    primaryHover: "#E52A2A",
    buttonForeground: "#FFFFFF",
    softAccentBackground: "#321B1B",
    focusIndicator: "#FF6868",
  },
} as const;

export const THEME_STORAGE_KEY = "dk-portfolio-theme";
