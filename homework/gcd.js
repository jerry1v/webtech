function gcd(a, b) {
  while (b !== 0) {
    const remainder = a % b;
    a = b;
    b = remainder;
  }
  return a;
}

console.log(gcd(84, 30)); // 6
console.log(gcd(12, 0));  // 12
console.log(gcd(7, 13));  // 1