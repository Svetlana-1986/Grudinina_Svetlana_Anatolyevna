// Написать функцию, которая будет принимать массив чисел, содержащий
// целые положительные и целые отрицательные числа, в качестве
// результата возвращать сумму четных положительных элементов
// переданного массива.

function sumEvenPositives(arr) {
  let sum = 0;
  for (let num of arr) {
    if (num > 0 && num % 2 === 0) {
      sum += num;
    }
  }
  return sum;
}

let arrNums = [1, -1, 2, 3, 4, -4, 6, 10];
console.log(sumEvenPositives(arrNums));

// 2 вариант решения

function getEvenSum(arr) {
  return arr
    .filter((num) => num >= 0 && num % 2 === 0)
    .reduce((sumNum, num) => sumNum + num, 0);
}

let arrNums2 = [1, -1, 2, 3, 4, -4, 6, 10];
console.log(getEvenSum(arrNums2));

// Написать функцию, которая будет принимать массив чисел, и будет
// убирать повторяющиеся значения из переданного массива, в качестве
// результата возвращать новый массив с уникальными значениями из
// исходного.

function getNoRepeatArray(a) {
  let newNums = [];
  for (let b of a) {
    if (!newNums.includes(b)) {
      newNums.push(b);
    }
  }
  return newNums;
}

let a = [2, 2, 3, 4, 4];
console.log(getNoRepeatArray(a));

// 2 вариант решения
function getNoRepeatArray2(a) {
  return a.filter((item, index, array) => array.indexOf(item) === index);
}

let arrNums3 = [2, 2, 3, 4, 4];
console.log(getNoRepeatArray2(arrNums3));

// 3 вариант решения - множество
function getNoRepeatArray3(a) {
  return [...new Set(a)];
}

let arrNums4 = [2, 2, 3, 4, 4, 5, 5];
console.log(getNoRepeatArray2(arrNums4));

// Написать функцию которая будет принимать два массива, и будет
// сравнивать их, если они идентичны (элементы совпадают по значению и
// по индексу) то функция возвращает true, в противном случае false.

function getSameArrays(a, b) {
  return a.length === b.length && a.every((item, index) => item === b[index]);
}

const arr1 = [1, 2, 3];
const arr2 = [1, 2, 3];

console.log(getSameArrays(arr1, arr2));

// Создайте объект и скопируйте данный объект с помощью: Object.assign()
// и spread оператора. Изменить любое свойство в копии объекта, и
// проверить не изменился ли исходный.

const numArrays = { en: "Good morning", span: "Buenos dias" };
const newNumArray = Object.assign({}, numArrays);
const newNumArray2 = { ...numArrays };
numArrays.en = "Hi";

console.log(newNumArray);
console.log(newNumArray2);
console.log(numArrays);

// Написать функцию которая будет принимать n-ое количество
// аргументов, в качестве результата функция будет возвращать сумму
// всех четных элементов. Для решения использовать цикл for (... of …).

function getArgs(...a) {
  let resultEvenSum = 0;
  for (let el of a) {
    if (el % 2 === 0) {
      resultEvenSum += el;
    }
  }
  return resultEvenSum;
}

console.log(getArgs(2, 3, 3, 4, 12));

//  Написать функцию которая будет принимать два массива, и в качестве
// результата будет возвращать только те значения которые есть и в
// первом и во втором массиве.

function getSame(a, b) {
  return a.filter((item) => b.includes(item));
}

const m1 = [1, 2, 3];
const m2 = [1, 2, 3, 4, 5];
console.log(getSame(m1, m2));
