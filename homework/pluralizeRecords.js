function pluralizeRecords(n) {
  const last = n % 10;
  const lastTwo = n % 100;
  let phrase = "было найдено";
  let noun = "записей";

  if (lastTwo < 11 || lastTwo > 14) {
    if (last === 1) {
      phrase = "была найдена";
      noun = "запись";
    } else if (last >= 2 && last <= 4) {
      noun = "записи";
    }
  }
  return `В результате выполнения запроса ${phrase} ${n} ${noun}`;
}

console.log(pluralizeRecords(21));  // ... была найдена 21 запись
console.log(pluralizeRecords(22));  // ... было найдено 22 записи
console.log(pluralizeRecords(112)); // ... было найдено 112 записей