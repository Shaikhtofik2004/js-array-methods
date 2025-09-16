// JavaScript Array all Methods

const arr = [10, 20, 30, 40, 50];

// 🔹 1. forEach()
// 👉 Just loop, no return.
arr.forEach((num) => {
    console.log(num)
});
// 10, 20, 30, 40, 50



// 🔹 2. map()
// 👉 Create new array after applying function.
const double = arr.map((num) => {
    return num * 2;
});
console.log(double);  // [20, 40, 60, 80, 100]



// 🔹 3. filter()
// 👉 Keep only items which pass condition.
const greaterThan = arr.filter((num) => {
    return num > 30;
});
console.log(greaterThan);   // [40, 50]



// 🔹 4. reduce()
// 👉 Convert full array into single value.
const sum = arr.reduce((a, b) => {
    return a + b;
});
console.log(sum)   // 150



// 🔹 5. find()
// 👉 First item which matches condition.
const firstAbove = arr.find((num) => {
    return num > 20;
});
console.log(firstAbove);   // 30



// 🔹 6. findIndex()
// 👉 Index of first match.
const idx = arr.includes((num) => {
    return num > 20;
});
console.log(idx);     // 2



// 🔹 7. some()
// 👉 Returns true if any item matches.
const hasBig = arr.some((num) => {
    return num > 45;
});
console.log(hasBig);    // true



// 🔹 8. every()
// 👉 Returns true if all items match.
const allBig = arr.every((num) => {
    return num > 5;
});
console.log(allBig);     // true



// 🔹 9. includes()
// 👉 Check if item is inside.
arr.includes(20);    // true



// 🔹 10. indexOf()
// 👉 Position of item.
arr.indexOf(30);    // 2



// 🔹 11. push() / pop()
// 👉 Add/remove from end.
arr.push(60); // [10,20,30,40,50,60]
arr.pop();    // [10,20,30,40,50]



// 🔹 12. unshift() / shift()
// 👉 Add/remove from start.
arr.unshift(0); // [99,10,20,30,40,50]
arr.shift();    // [10,20,30,40,50]



// 🔹 13. slice()
// 👉 Copy portion (does not change original).
const part = arr.slice(1, 3);   // [20, 30]



// 🔹 14. splice()
// 👉 Add/remove items (changes original).
arr.splice(2, 1, 99);    // [10, 20, 99, 40, 50]



// 🔹 15. sort()
// 👉 Arrange items.
const sorted = [...arr].sort((a, b) => b - a);      // [50, 40, 30, 20, 10]



// 🔹 16. join()
// 👉 Convert array to string.
arr.join("-");      // "10-20-30-40-50"