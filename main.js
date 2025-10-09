"use strict";

// все типы данных
// string
const nameUser = "Mark";

// number
const ageUser = 40;

// bigint
const bigDigit = 123n;

// boolean
let isOnline = true;

// null
let currentUsers = null;

// undefind
let birthdayUser;

// Symbol
const secretUser = Symbol("password");

// Object
const dateBaseUser = { name: "Alex", age: 34, birthday: "10.12.1990" };

console.log(`
    ${nameUser} 
    ${ageUser} 
    ${bigDigit} 
    ${isOnline} 
    ${currentUsers} 
    ${birthdayUser}
`);
console.log(secretUser);
console.log(dateBaseUser);

// typeof
console.log(`
    nameUser: ${typeof nameUser} 
    ageUser: ${typeof ageUser} 
    bigDigit: ${typeof bigDigit} 
    isOnline: ${typeof isOnline} 
    currentUsers: ${typeof currentUsers} 
    birthdayUser: ${typeof birthdayUser}
    secretUser: ${typeof secretUser}
    dateBaseUser:${typeof dateBaseUser}

`);

// явное преобразование типов

// String()
// вывод "40", число можно преобразовать в строку
console.log(String(ageUser));

// вывод "1", число можно преобразовать в строку
currentUsers = 1;
console.log(String(currentUsers));

// вывод "true", возвращает новое значение тип string
console.log(String(isOnline));

// Number()
// вывод NaN, в строке есть буквы
console.log(Number(nameUser));

// вывод NaN, второй точки в числе быть не может
birthdayUser = "20.06.1990";
console.log(Number(birthdayUser));

// вывод 1, true=1 false=0
console.log(Number(isOnline));

// Boolean()
// вывод true, переменная содержит значение
console.log(Boolean(currentUsers));

// вывод true, переменная содержит не пустую строку
console.log(Boolean(nameUser));

// Неявное преобразование типов
// если есть + с хотя бы одной строкой, всё другие значения автоматически превращается в строку:

// вывод "332"
console.log("33" + 2);
// вывод "Hello true"
console.log("Hello " + true);
// вывод "Value: null"
console.log("Value: " + null);

// Операторы сравнения

// == нестрогое сравнение, приводит типы к числу
// true — строка "7" преобразуется в число 7
console.log(7 == "7");
// вывод true, true = 1
console.log(true == 1);

// === строгое сравнение, без приведения типов
// вывод false — сравнивает тип number и тип string
console.log(7 === "7");

// вывод false -  разные типы данных
console.log(true === 1);

// Неравенство:

// != нестрогое - приводит типы к числу
// true - 7 не равно восьми
console.log(7 != "8");
// false - 5 равно 5
console.log(5 != "5");

// !== строгое неравенство, типы должны совпадать

// true — типы разные
console.log(5 !== "5");
// false, 5 равно 5
console.log(5 !== 5);

// Сравнения чисел
console.log(5 > 4); // true
console.log(6 <= 4); // false

// Сравнение строк
// используется лексикографический порядок - Unicode-код каждого символа
// вывод true - a-97, b-98
console.log("a" < "b");
