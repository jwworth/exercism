export function twoSum(array1, array2) {
  return Number(array1.join('')) + Number(array2.join(''));
}

export function luckyNumber(value) {
  const numberLetters = [...String(value)];
  let numberReversed = '';

  for (let i = numberLetters.length - 1; i >= 0; i--) {
    numberReversed += numberLetters[i];
  }

  return numberReversed === numberLetters.join('');
}

export function errorMessage(input) {
  if (!input) {
    return 'Required field';
  }

  return Number(input) ? '' : 'Must be a number besides 0';
}
