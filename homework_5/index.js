// Объекты

const myFavoriteFilm = {
  name: "Ocean's Eleven",
  year: "2001",
  date: "December",
  country: "USA",
  director: "Steven Soderbergh",
};

myFavoriteFilm.revenue = "450,7 $";
console.log(myFavoriteFilm);

myFavoriteFilm.getFilmName = function getFilmName() {
  return myFavoriteFilm.name;
};

console.log(myFavoriteFilm);
console.log(myFavoriteFilm.getFilmName());

delete myFavoriteFilm.date;
console.log(myFavoriteFilm);

// Реализовать функцию которая будет принимать числовой диапазон в
// качестве параметров [min, max] и будет возвращать случайное целое
// число из данного диапазона.

// npm install prompt-sync

// const prompt = require("prompt-sync")();

const min = Number(prompt("Введите минимальное число: "));
const max = Number(prompt("Введите максимальное число: "));

function getRandomNum(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(getRandomNum(min, max));

// Реализовать функцию которая будет определять, в каком регистре
// записан n элемент переданной строки, если в верхнем то вернуть true, в
// противном случае вернуть false.

let strUser = prompt("Введите строку:");
let n = Number(prompt("Введите номер символа, начиная с 0:"));

function checkCase(strUser, n) {
  let letter = strUser[n];
  return letter === letter.toUpperCase();
}

console.log(checkCase(strUser, n));

//  Реализовать функцию которая заменяет в строке str, все вхождения
// подстроки find, на подстроку replace.

let str = prompt("Введите исходную строку:");
let find = prompt("Что заменить:");
let replace = prompt("На что заменить:");

function changeString(str, find, replace) {
  return str.replaceAll(find, replace);
}

console.log(changeString(str, find, replace));
