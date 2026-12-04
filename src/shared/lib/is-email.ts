function hasEnclosedDot(domain: string) {
  const dot = domain.indexOf(".");

  return dot > 0 && !domain.endsWith(".");
}

export function isEmail(value: string) {
  const address = value.trim();
  const parts = address.split("@");
  const [name, domain] = parts;

  if (parts.length !== 2 || !name || !domain) return false;

  return !address.includes(" ") && hasEnclosedDot(domain);
}
