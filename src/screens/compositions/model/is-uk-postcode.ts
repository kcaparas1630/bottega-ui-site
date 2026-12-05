const inwardLength = 3;

function isLetter(character: string | undefined) {
  return character !== undefined && character >= "a" && character <= "z";
}

function isDigit(character: string | undefined) {
  return character !== undefined && character >= "0" && character <= "9";
}

function isOutwardCode(code: string) {
  const area = isLetter(code[1]) ? 2 : 1;

  if (!isLetter(code[0]) || !isDigit(code[area])) return false;

  const rest = code.slice(area + 1);

  return (
    rest === "" || (rest.length === 1 && (isLetter(rest) || isDigit(rest)))
  );
}

function isInwardCode(code: string) {
  return isDigit(code[0]) && isLetter(code[1]) && isLetter(code[2]);
}

export function isUkPostcode(value: string) {
  const postcode = value.trim().toLowerCase();
  const inward = postcode.slice(-inwardLength);
  const outward = postcode.slice(0, -inwardLength).trimEnd();

  return (
    postcode.length > inwardLength &&
    isOutwardCode(outward) &&
    isInwardCode(inward)
  );
}
