function isLetterOrDigit(character: string) {
  return (
    (character >= "a" && character <= "z") ||
    (character >= "0" && character <= "9")
  );
}

function wordsOf(name: string) {
  const words: string[] = [];
  let word = "";

  for (const character of name.toLowerCase()) {
    if (isLetterOrDigit(character)) {
      word += character;
      continue;
    }

    if (word !== "") words.push(word);

    word = "";
  }

  if (word !== "") words.push(word);

  return words;
}

export function stateId(name: string) {
  return `state-${wordsOf(name).join("-")}`;
}
