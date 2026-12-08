// Возвращает BigInt для точного результата. F(0) = 0, F(1) = 1.
function fibb(n) {
  let current = 0n;
  let next = 1n;
  for (let i = 0; i < n; i++) {
    const sum = current + next;
    current = next;
    next = sum;
  }
  return current;
}
