// .map() = accepts a callback and applies that function to each element in an array, then it returns a new array

const newDiv = document.getElementById('div');

// Test Problem 1: Square Numbers in the array

const number = [1, 2 , 3, 4, 5, 6];
const squareNumber = number.map(squareNumbers);
const tripleNumber = number.map(tripleNumbers);

console.log(number);
console.log(squareNumber);
console.log(tripleNumber);

function squareNumbers(element){
  return Math.pow(element, 2);
}

function tripleNumbers(element){
  return Math.pow(element, 3);
}



// Test Problem 2: return text as uppercase and lowercase

const words = ["sandy", "squidward", "spongebob", "patrick"];
const upperWords = words.map(uppercase);
const lowerWords = words.map(lowercase);

console.log(upperWords);
console.log(lowerWords);

function uppercase(element) {
  return element.toUpperCase();
}

function lowercase(element) {
  return element.toLowerCase();
}


// Test Problem 3: return date in US formatting (month/day/year)

const dates = ["2025-11-7", "2025-11-8", "2025-23-9"];
const usDates = dates.map(updateDateFormat);

console.log(usDates)

function updateDateFormat(element) {
  const parts = element.split("-");
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}