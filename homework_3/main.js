// библиотека prompt-sync - создаёт функцию prompt(), похожую на ту, что есть в браузере
// npm install prompt-sync
// const prompt = require("prompt-sync")();

// Уровень 1 — Простой

// 1. Условные операторы
// Напиши программу, которая спрашивает возраст пользователя через prompt() и
// выводит:
// Если < 18 → "Доступ запрещён!"
// Иначе → "Доступ разрешён!"

const userAgeNow = Number(prompt("Сколько тебе лет?"));

if (userAgeNow < 18) {
  console.log("Доступ запрещён");
} else {
  console.log("Доступ разрешён");
}

// 2. Тернарный оператор

const userAge = Number(prompt("Сколько тебе лет?"));

const rezult = userAge > 18 ? "Доступ разрешён" : "Доступ запрещен";
console.log(rezult);

// 3. Конструкция switch
// Напиши код, который принимает через prompt() день недели (число от 1 до 7)
// и выводит название дня:
// 1 — Понедельник, 2 — Вторник, … 7 — Воскресенье.
// Если введено число вне диапазона — выведи "Ошибка: такого дня нет!"

const dayOfWeek = Number(
  prompt("Введите число соответствующее дню недели (число от 1 до 7):")
);

switch (dayOfWeek) {
  case 1:
    console.log("Понедельник");
    break;
  case 2:
    console.log("Вторник");
    break;
  case 3:
    console.log("Среда");
    break;
  case 4:
    console.log("Четверг");
    break;
  case 5:
    console.log("Пятница");
    break;
  case 6:
    console.log("Суббота");
    break;
  case 7:
    console.log("Воскресенье");
    break;

  default:
    console.log("Ошибка: такого дня нет!");
}

// 4. Цикл while
// Напиши цикл, который выводит числа от 1 до 5 включительно.

let num = 1;

while (num <= 5) {
  console.log(num);
  num++;
}

// 5. Цикл for
// Напиши цикл for , который выводит квадраты чисел от 1 до 10 (например, 1 4 9 16
// … ).

for (let number = 1; number <= 10; number++) {
  console.log(number ** 2);
}

// Уровень 2 — Умеренный

// 1. Логические операторы
// Напиши код, который определяет, может ли пользователь войти на сайт:
// const isAdmin = true;
// const hasToken = false;
// Если пользователь админ или имеет токен, вывести "Доступ разрешён" ,
// иначе — "Нет доступа" .

const isAdmin = true;
const hasToken = false;

if (isAdmin === true || hasToken === true) {
  console.log("Доступ разрешён");
} else {
  console.log("Нет доступа");
}

// 2. Комбинации &&, ||, !
// Напиши выражение, которое вернёт true , если переменная x находится в
// диапазоне от 10 до 20 включительно
// и не равна 15.
// Проверь работу кода с несколькими значениями.

const d = Number(prompt("Введите число:"));

console.log(d >= 10 && d <= 20 && d !== 15);

// 3. Цикл с условием
// Пользователь вводит число N .
// Используя цикл while , выведи все числа от N до 0 в консоль.

let digit = Number(prompt("Введите число:"));

while (digit >= 0) {
  console.log(digit);
  digit -= 1;
}

// 4. break и continue
// Используя цикл for , выведи все числа от 1 до 10,
// но:
// если число равно 7 — пропусти итерацию ( continue )
// если число равно 9 — прерви цикл ( break )

for (let digitNext = 1; digitNext <= 10; digitNext++) {
  if (digitNext === 7) {
    continue;
  }
  if (digitNext === 9) {
    break;
  }
  console.log(digitNext);
}

// 5. Практика: длина наибольшего отрезка
// Задано три числа a , b , c .
// Определи и выведи длину наибольшего из трёх отрезков

const a = 5;
const b = 10;
const c = 7;

let maxDigit;

if (a >= b && a >= c) {
  maxDigit = a;
} else if (b >= a && b >= c) {
  maxDigit = b;
} else {
  maxDigit = c;
}

console.log(maxDigit);

// Уровень 3 — Сложный

// 1. Система рекомендаций по погоде
// Создай переменную temperature (в градусах Цельсия).
// Выведи рекомендацию по температуре:
// ниже -30: "Оставайтесь дома!"
// от -30 до -10: "Сегодня холодно"
// от -10 до +5: "Не холодно"
// от +5 до +15: "Тепло"
// от +15 до +25: "Очень тепло"
// от +25 до +35: "Жарко"
// 35 и выше: "Пекло!"

const temperature = Number(prompt("Temperature:"));

if (temperature < -30) {
  console.log("Оставайтесь дома!");
} else if (temperature >= -30 && temperature < -10) {
  console.log("Сегодня холодно");
} else if (temperature >= -10 && temperature < 5) {
  console.log("Не холодно");
} else if (temperature >= 5 && temperature < 15) {
  console.log("Тепло");
} else if (temperature >= 15 && temperature < 25) {
  console.log("Очень тепло");
} else if (temperature >= 25 && temperature < 35) {
  console.log("Жарко");
} else {
  console.log("Пекло!");
}

// 2. Роль пользователя (switch)
// Пусть есть переменная role , принимающая одно из значений:
// "admin" , "manager" , "user" , "guest" .
// С помощью switch выведи персонализированное сообщение, например:
// admin → "Добро пожаловать, администратор!"
// manager → "Привет, менеджер!"
// user → "Рады видеть вас снова!"
// guest → "Пожалуйста, войдите в систему"

let role = prompt(
  "Введите уровень доступа (admin , manager , user , guest):  "
);

switch (role) {
  case "admin":
    console.log("Добро пожаловать, администратор!");
    break;
  case "manager":
    console.log("Привет, менеджер!");
    break;
  case "user":
    console.log("Рады видеть вас снова!");
    break;
  case "guest":
    console.log("Пожалуйста, войдите в систему");
    break;
}

// 3. Подсчёт дней до окончания
// В автосалоне есть N автомобилей. Каждый день количество машин уменьшается в 2
// раза.
// Определи, на какой день количество автомобилей станет меньше M .
// Выведи результат в виде:
// "На X-й день количество машин стало меньше M"

let numberOfCars = Number(prompt("Количество автомобилей в автосалоне: "));
let extremeQuantity = Number(prompt("Введите пороговое количество машин: "));
let countDays = 0;

while (numberOfCars > extremeQuantity) {
  numberOfCars /= 2;
  countDays++;
}

console.log(
  `На ${countDays}-й день количество машин стало меньше ${extremeQuantity}`
);

// 4. Поиск годов (for + логика)
// Найди:
// 1. Год первого полёта человека в космос (1961).

let firstSpaceFlightYear = 1961;

for (let year = 2025; year >= firstSpaceFlightYear; year--) {
  if (year === firstSpaceFlightYear) {
    console.log("Год первого полёта человека в космос:", firstSpaceFlightYear);
    break;
  }
}

// 2. Количество високосных лет между 1800 и 2020 годами.
// Используй цикл for и счётчик итераций.
// Високосный год делится на 4, но не делится на 100, или делится на 400.

let count = 0;

for (let year = 1800; year <= 2020; year++) {
  if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    count++;
  }
}

console.log(count);
