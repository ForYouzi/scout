import type { Theme } from "@yaakapp/api";

// Colors and roles come from https://github.com/apollo-theme/apollo-palette. In the editor,
// `primary` colors keys, `notice` strings, `info` numbers, and `warning` attribute values.

export const apolloDark: Theme = {
  id: "apollo",
  label: "Apollo",
  dark: true,
  base: {
    surface: "#141617",
    surfaceHighlight: "#1c1f20",
    text: "#cfbc97",
    textSubtle: "#928374",
    textSubtlest: "#928374",
    border: "#3c3836",
    borderSubtle: "#3c3836",
    borderFocus: "#fabd2f",
    selection: "#3c383680",
    primary: "#fabd2f",
    secondary: "#928374",
    info: "#83a598",
    success: "#b8bb26",
    notice: "#8ec07c",
    warning: "#fabd2f",
    danger: "#fb4934",
  },
  components: {
    editor: {
      selection: "#3c383680",
      primary: "#8ec07c",
      info: "#d3869b",
      notice: "#b8bb26",
      warning: "#d3869b",
    },
  },
};

export const apolloLight: Theme = {
  id: "apollo-light",
  label: "Apollo Light",
  dark: false,
  base: {
    surface: "#f9f5d7",
    surfaceHighlight: "#f2e5bc",
    text: "#3c3836",
    textSubtle: "#504945",
    textSubtlest: "#665c54",
    border: "#ebdbb2",
    borderSubtle: "#ebdbb2",
    borderFocus: "#8a5200",
    selection: "#ebdbb2",
    primary: "#8a5200",
    secondary: "#665c54",
    info: "#076678",
    success: "#6b6700",
    notice: "#356b4d",
    warning: "#8a5200",
    danger: "#9d0006",
  },
  components: {
    editor: {
      selection: "#ebdbb2",
      primary: "#356b4d",
      info: "#8f3f71",
      notice: "#6b6700",
      warning: "#8f3f71",
    },
  },
};
