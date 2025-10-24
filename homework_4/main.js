// Функция

// 1. Напиши функцию sumTo(n) , которая возвращает сумму всех чисел от 1 до n .

// // ➡️Пример: sumTo(5) → 15

const prompt = require("prompt-sync")();

const n = Number(prompt("Введите число n: "));

function sumTo(n) {
  let result = 0;
  for (let i = 1; i <= n; i++) {
    result += i;
  }
  return result;
}

let finalResult = sumTo(n);
console.log(`Сумма чисел от 1 до ${n} = ${finalResult}`);

// const sumTo = (n) => {
//   let result = 0;
//   for (let i = 1; i <= n; i++) {
//     result += i;
//   }
//   return result;
// }
// console.log(sumTo(n));

// 2. Степень числа
// Напиши функцию pow(base, exponent) , которая возводит base в степень exponent
// с помощью цикла.
// ➡️Пример: pow(2, 3) → 8

const base = Number(prompt("Введите число: "));
const exponent = Number(prompt("Введите степень: "));

function pow(base, exponent) {
  let rez = 1;
  for (let i = 0; i < exponent; i++) {
    rez *= base;
  }
  return rez;
}

let powRezult = pow(base, exponent);
console.log(powRezult);

// 2 вариант
// const pow = (base, exponent) => {
//   let rez = 1;
//   for (let i = 0; i < exponent; i++) {
//     rez *= base;
//   }
//   return rez;
// }
// console.log(pow(base, exponent));

// 3. Подсчёт чётных чисел
// Функция countEven(n) должна вернуть количество чётных чисел от 1 до n .
// ➡️Пример: countEven(10) → 5

const n = Number(prompt("Введите число "));

function countEven(n) {
  let count = 0;
  for (let i = 1; i <= n; i++) {
    if (i % 2 === 0) {
      count += 1;
    }
  }
  return count;
}

const evenNumber = countEven(n);
console.log(evenNumber);

// 4. Факториал числа
// Реализуй factorial(n) с помощью цикла.
// ➡️Пример: factorial(5) → 120

const n = Number(prompt());

function factorial(n) {
  let countFact = 1;
  for (let i = 1; i <= n; i++) {
    countFact *= i;
  }
  return countFact;
}

const finRezult = factorial(5);
console.log(finRezult);

// 2 вариант
// const factorial = (n) => {
//   let countFact = 1;
//   for (let i = 1; i <= n; i++) {
//     countFact *= i;
//   }
//   return countFact;
// };
// console.log(actorial(n));

// 5. Повтор строки
// Напиши функцию repeatText(text, count) , которая возвращает строку,
// повторённую count раз подряд (без String.repeat ).
// ➡️Пример: repeatText('Hi', 3) → 'HiHiHi'

const text = prompt("Введите текс: ");
const count = Number(prompt("Введите число повторений: "));

function repeatText(text, count) {
  let resultText = "";

  for (let i = 0; i < count; i++) {
    resultText += text;
  }
  return resultText;
}

const repeatResult = repeatText(text, count);
console.log(repeatResult);

// 6. Числа в диапазоне
// Функция printRange(start, end) выводит все числа от start до end
// (включительно).
// ➡️Пример: printRange(3, 7) → 3 4 5 6 7

const start = Number(prompt("Введите число: "));
const end = Number(prompt("Введите число: "));

function printRange(start, end) {
  for (let i = start; i <= end; i++) {
    console.log(i);
  }
}

printRange(start, end);

// 7. Подсчёт цифр
// Функция countDigits(num) возвращает, сколько цифр в числе num .
// ➡️Пример: countDigits(12345) → 5

const num = Number(prompt("Введите число: "));

function countDigits(num) {
  let count = 0;
  let n = num < 0 ? -num : num; // убираем знак минус, если число отрицательное

  if (n === 0) return 1; // 0 — одна цифра

  while (n > 0) {
    n = Math.floor(n / 10); // Math.floor() - отбрасывает дробную часть числа, всегда округляя вниз (убираем последнюю цифру)
    count += 1;
  }

  return count;
}

const countResult = countDigits(num);
console.log(`Количество цифр: ${countResult}`);

// 2 вариант
// const countDigits = (num) => {
//   let count = 0;
//   let n = num < 0 ? -num : num; // убираем знак минус, если число отрицательное

//   if (n === 0) return 1; // 0 — одна цифра

//   while (n > 0) {
//     n = Math.floor(n / 10); // Math.floor() - отбрасывает дробную часть числа, всегда округляя вниз (убираем последнюю цифру)
//     count += 1;
//   }

//   return count;
// }
// console.log(countDigits(num));

// 8. Сумма цифр числа
// Функция sumDigits(num) находит сумму всех цифр числа (используя % и
// Math.floor ).
// ➡️Пример: sumDigits(123) → 6

const numUser = Number(prompt("Введите число:"));

function sumDigits(num) {
  let rez = 0;

  while (num > 0) {
    rez += num % 10; // добавляем последнюю цифру
    num = Math.floor(num / 10); // убираем последнюю цифру
  }

  return rez;
}

const getNum = sumDigits(numUser);
console.log(getNum);

// 2 вариант
// const sumDigits = (num) => {
//   let rez = 0;

//   while (num > 0) {
//     rez += num % 10;           // добавляем последнюю цифру
//     num = Math.floor(num / 10); // убираем последнюю цифру
//   }

//   return rez;
// }
// console.log(sumDigits(num));

// 9. Таблица умножения
// Функция printTable(n) выводит таблицу умножения для числа n (от 1 до 10).
// ➡️Пример:
// 3 × 1 = 3
// 3 × 2 = 6
// ...
// 3 × 10 = 30

const n = Number(prompt("Введите число: "));

function printTable(n) {
  for (let i = 1; i <= 10; i++) {
    console.log(`${n} * ${i} = ${n * i}`);
  }
}

printTable(n);

// 2 вариант
// const printTable = (n) => {
//   for (let i = 1; i <= 10; i++) {
//     console.log(`${n} * ${i} = ${n * i}`);
//   }
// }

// printTable(n);

// 10. Обратный отсчёт
// Функция countdown(from) выводит все числа от from до 1.
// ➡️Пример: countdown(5) → 5 4 3 2 1

const from = Number(prompt("Введите число: "));

function countdown(from) {
  for (let i = from; i > 0; i--) {
    console.log(i);
  }
}

countdown(from);

// // 2 вариант
// const countdown = (from) => {
//   for (let i = from; i > 0; i--) {
//     console.log(i);
//   }
// };

// countdown(from);
