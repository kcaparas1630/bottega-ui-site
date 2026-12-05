const hexDigits = "0123456789abcdef";
const hexLength = 7;
const hoverShade = 0.875;
const textContrastMinimum = 4.5;

function isHex(value: string) {
  if (value.length !== hexLength || !value.startsWith("#")) return false;

  for (const digit of value.slice(1)) {
    if (!hexDigits.includes(digit)) return false;
  }

  return true;
}

export function parseHex(typed: string): string | null {
  const trimmed = typed.trim().toLowerCase();
  const hex = trimmed.startsWith("#") ? trimmed : `#${trimmed}`;

  return isHex(hex) ? hex : null;
}

function channels(hex: string) {
  return [1, 3, 5].map((start) =>
    Number.parseInt(hex.slice(start, start + 2), 16),
  );
}

function toHex(values: number[]) {
  const digits = values.map((value) =>
    Math.round(value).toString(16).padStart(2, "0"),
  );

  return `#${digits.join("")}`;
}

export function deeper(hex: string) {
  return toHex(channels(hex).map((value) => value * hoverShade));
}

function linear(channel: number) {
  const share = channel / 255;

  return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string) {
  const [red = 0, green = 0, blue = 0] = channels(hex).map(linear);

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(one: string, two: string) {
  const [lighter = 0, darker = 0] = [luminance(one), luminance(two)].sort(
    (first, second) => second - first,
  );

  return (lighter + 0.05) / (darker + 0.05);
}

export function contrastVerdict(foreground: string, background: string) {
  const value = contrast(foreground, background);

  return {
    ratio: `${(Math.floor(value * 10) / 10).toFixed(1)}:1`,
    passes: value >= textContrastMinimum,
  };
}

export type ContrastVerdict = ReturnType<typeof contrastVerdict>;
