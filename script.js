// 1. Empty Multidimensional Array
var multiArr = [[], []];
console.log("Empty Multi Array:", multiArr);


// 2. Multidimensional Array (Matrix)
var matrix = [
  [0, 1, 2, 3],
  [1, 0, 1, 2],
  [2, 1, 0, 1]
];
console.log("Matrix:", matrix);


// 3. Counting 1 to 10
console.log("Counting 1 to 10:");
for (var i = 1; i <= 10; i++) {
  console.log(i);
}


// 4. Multiplication Table
var tableNum = +prompt("Enter table number:");
var tableLength = +prompt("Enter table length:");

console.log("Table of " + tableNum);

for (var i = 1; i <= tableLength; i++) {
  console.log(tableNum + " x " + i + " = " + (tableNum * i));
}


// 5. Print Fruits Array Items
var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

for (var i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}


// 6a. Counting
var count = "";
for (var i = 1; i <= 15; i++) {
  count += i + ", ";
}
console.log("Counting:", count);


// 6b. Reverse counting
var rev = "";
for (var i = 10; i >= 1; i--) {
  rev += i + ", ";
}
console.log("Reverse:", rev);


// 6c. Even numbers
var even = "";
for (var i = 0; i <= 20; i += 2) {
  even += i + ", ";
}
console.log("Even:", even);


// 6d. Odd numbers
var odd = "";
for (var i = 1; i <= 19; i += 2) {
  odd += i + ", ";
}
console.log("Odd:", odd);


// 6e. Series (2k, 4k...)
var series = "";
for (var i = 2; i <= 20; i += 2) {
  series += i + "k, ";
}
console.log("Series:", series);


// 7. Search Item
var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var search = prompt("What do you want to search?").toLowerCase();

var found = false;

for (var i = 0; i < A.length; i++) {
  if (A[i] === search) {
    found = true;
    console.log(search + " is available at index " + i);
    break;
  }
}

if (!found) {
  console.log(search + " is NOT available in the list.");
}


// 8. Largest Number
var B = [24, 53, 78, 91, 12];
var largest = B[0];

for (var i = 1; i < B.length; i++) {
  if (B[i] > largest) {
    largest = B[i];
  }
}

console.log("Largest number:", largest);


// 9. Smallest Number
var C = [24, 53, 78, 91, 12];
var smallest = C[0];

for (var i = 1; i < C.length; i++) {
  if (C[i] < smallest) {
    smallest = C[i];
  }
}

console.log("Smallest number:", smallest);


// 10. Multiples of 5 (1 to 100)
console.log("Multiples of 5:");
for (var i = 5; i <= 100; i += 5) {
  console.log(i);
}
