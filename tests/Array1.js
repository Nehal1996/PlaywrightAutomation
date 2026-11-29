
const fruits=["cherry","apple","banana"];

fruits.push("kiwi");
console.log(fruits);

fruits.pop("kiwi");
console.log(fruits);

fruits.unshift("orange");
console.log(fruits);

fruits.shift("orange");
console.log(fruits);

const abc=fruits.indexOf("apple");
console.log(abc);

const middle=fruits.splice(abc, 1);
console.log(middle);
console.log(fruits);