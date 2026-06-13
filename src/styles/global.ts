import { StyleSheet } from "react-native";
export const COLORS = {
  primary: "#c6f333",
  secondary: "#ffffff",
  dark: "#000000",
  textLight: "#ffffff",
  textDark: "#000000",
  primaryText: "#4a7040",
  backgroundColor: "#121509",
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: COLORS.dark,
    padding: 24,
    paddingTop: 50,
    paddingBottom: 36,
    paddingLeft: 24,
    paddingRight: 24,
  },
  Header: {
    color: COLORS.secondary,
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    paddingTop: 25,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: COLORS.primary,
  },
  date: {
    color: COLORS.secondary,
    fontSize: 16,
    textAlign: "right",
    fontWeight: "normal",
    paddingTop: 20,
  },

  subtitle: {
    fontSize: 16,
    fontWeight: "normal",
    color: COLORS.textLight,
  },

  textLight: {
    fontSize: 16,
    fontWeight: "normal",
    color: COLORS.textLight,
  },

  textDark: {
    fontSize: 16,
    fontWeight: "normal",
    color: COLORS.textDark,
  },

  button: {
    backgroundColor: COLORS.primary,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },

  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.primaryText,
  },
});
