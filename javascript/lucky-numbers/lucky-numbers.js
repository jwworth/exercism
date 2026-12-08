export function twoSum(array1, array2) {
  return Number(array1.join('')) + Number(array2.join(''));
}

export function luckyNumber(value) {
  const numberLetters = String(value).split('');
  let numberReversed = '';

  for (let i = numberLetters.length - 1; i >= 0; i--) {
    numberReversed += numberLetters[i];
  }

  return numberReversed === numberLetters.join('');
}

export function errorMessage(input) {
  let result = '';

  if (!Boolean(input)) {
    result = 'Required field';
  } else if (Number.isNaN(Number(input)) || input === '0') {
    result = 'Must be a number besides 0';
  }

  return result;
}
