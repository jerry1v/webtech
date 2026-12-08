function getSortedArray(array, key) {
  const result = [];
  for (let i = 0; i < array.length; i++) {
    const item = array[i];
    let j = i;
    while (j > 0 && result[j - 1][key] > item[key]) {
      result[j] = result[j - 1];
      j--;
    }
    result[j] = item;
  }
  return result;
}
