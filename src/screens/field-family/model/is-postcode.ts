const postcodeLength = 5;

function isDigit(character: string) {
  return character >= "0" && character <= "9";
}

export function isPostcode(value: string) {
  if (value.length !== postcodeLength) return false;

  for (const character of value) {
    if (!isDigit(character)) return false;
  }

  return true;
}
