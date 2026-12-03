/** Whether a value looks like a whole email address: something, @, a domain with a dot. */
export function isEmail(value: string) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value.trim());
}
