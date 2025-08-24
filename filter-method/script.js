// .filter() = creates a new array by filtering out elements


// Test Problem 1: filter between even and odd numbers in array;
let numbers = [1, 2, 3, 4, 5, 6, 7];
let filterEven = numbers.filter(evenNumbers);
let filterOdd = numbers.filter(oddNumbers);

console.log(filterEven);
console.log(filterOdd);

function evenNumbers(element){
  return element % 2 === 0;
}


function oddNumbers(element){
  return element % 2 !== 0;
}


// Test Problem 2: filter between adults and children

let ages = [12, 14, 16, 18, 18, 22, 60];
let adult = ages.filter(isAdult);
let child = ages.filter(isChild);

console.log(`The adults are: ${adult}`);
console.log(`The children are: ${child}`);

function isAdult(element) {
  return element >= 18;
}

function isChild(element) {
  return element < 18;
}