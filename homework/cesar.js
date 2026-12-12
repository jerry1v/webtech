// Сдвиг 8: «эзтыхз фзъзъз» → «хакуна матата».
function cesar(str, shift, action) {
  const lower = "абвгдеёжзийклмнопрстуфхцчшщъыьэюя";
  const upper = lower.toUpperCase();
  const length = lower.length;
  const offset = (action === "decode" ? -shift : shift) % length;
  let result = "";

  for (const char of str) {
    const alphabet = upper.includes(char) ? upper : lower;
    const index = alphabet.indexOf(char);
    result += index < 0 ? char : alphabet[(index + offset + length) % length];
  }
  return result;
}

console.log(cesar("хакуна матата", 8, "encode")); // эзтыхз фзъзъз
console.log(cesar("эзтыхз фзъзъз", 8, "decode")); // хакуна матата
console.log(cesar("Я!", 1, "encode"));           // А!