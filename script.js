//Сделай функцию max(a, b), которая возвращает большее значение.
function max(a, b) {
  if (a > b) {
    return a + " Больше чем " + b;
  } else {
    return b + " Больше чем " + a;
  }
}

let numberA = prompt("Enter a");
let numberB = prompt("Enter b");
console.log(max(numberA, numberB));

//Функция max(a, b) принимает два значения — a и b. Её задача — определить, какое из них больше, и вернуть текст с результатом.