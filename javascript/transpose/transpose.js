export const transpose = (lines) => {
  const result = [];

  for (let lineIndex = 0; lineIndex < lines.length; lineIndex++) {
    const letters = [...lines[lineIndex]];

    for (let letterIndex = 0; letterIndex < letters.length; letterIndex++) {
      result[letterIndex] ??= '';

      while (result[letterIndex].length < lineIndex) {
        result[letterIndex] += ' ';
      }

      result[letterIndex] += letters[letterIndex];
    }
  }

  return result;
};
