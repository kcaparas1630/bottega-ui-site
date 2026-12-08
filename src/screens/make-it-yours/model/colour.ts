const hexDigits = "0123456789abcdef";
const hexLength = 7;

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

function channelsOf(hex: string) {
  return [1, 3, 5].map((start) =>
    Number.parseInt(hex.slice(start, start + 2), 16),
  );
}

export function mixHex(hex: string, toward: string, amount: number) {
  const target = channelsOf(toward);

  return `#${channelsOf(hex)
    .map((channel, index) => {
      const mixed = Math.round(
        channel + ((target[index] ?? channel) - channel) * amount,
      );

      return mixed.toString(16).padStart(2, "0");
    })
    .join("")}`;
}
