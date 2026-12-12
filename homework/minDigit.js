function minDigit(x) {
  let smallest = 9;
  do {
    const digit = x % 10;
    if (digit < smallest) smallest = digit;
    x = (x - digit) / 10;
  } while (x > 0 && smallest !== 0);
  return smallest;
}

console.log(minDigit(5307)); // 0
console.log(minDigit(954));  // 4
console.log(minDigit(0));    // 0