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
