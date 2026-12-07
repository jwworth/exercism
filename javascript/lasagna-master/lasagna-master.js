export const cookingStatus = (timeLeft) => {
  let result = 'You forgot to set the timer.';
  if (timeLeft === 0) {
    result = 'Lasagna is done.';
  } else if (timeLeft > 0) {
    result = 'Not done, please wait.';
  }

  return result;
};

export const preparationTime = (layers, timePerLayer = 2) => {
  return layers.length * timePerLayer;
};

export const quantities = (layers) => {
  const noodleCount = layers.filter((layer) => layer === 'noodles').length;
  const sauceCount = layers.filter((layer) => layer === 'sauce').length;

  return {noodles: noodleCount * 50, sauce: sauceCount * 0.2};
};

export const addSecretIngredient = (friendsList, myList) => {
  myList.push(friendsList[friendsList.length - 1]);
};

export const scaleRecipe = (recipe, scale) => {
  const multiplier = scale / 2;

  const result = Object.fromEntries(
    Object.entries(recipe).map(([key, value]) => [key, value * multiplier]),
  );

  return result;
};
