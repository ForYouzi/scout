import { expect, test } from "vitest";
import { plugin } from "../src";

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

const TEXT = ["text", "textSubtle", "textSubtlest", "primary", "secondary", "info"] as const;
const STATUS = ["success", "notice", "warning", "danger"] as const;

// Scout's default settings name these IDs (crates/yaak-models/src/queries/settings.rs)
test.each([
  ["apollo", true],
  ["apollo-light", false],
])("%s is built in and readable", (id, dark) => {
  const theme = plugin.themes?.find((t) => t.id === id);
  expect(theme?.dark).toBe(dark);

  for (const colors of [theme?.base, { ...theme?.base, ...theme?.components?.editor }]) {
    for (const surface of [colors?.surface, colors?.surfaceHighlight]) {
      for (const key of [...TEXT, ...STATUS]) {
        expect(
          contrast(colors?.[key] ?? "", surface ?? ""),
          `${key} on ${surface}`,
        ).toBeGreaterThan(4.5);
      }
    }
  }
});
