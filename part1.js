// 1-

// console.log(Number("123") + 7);

// 2-

// let x = 0;
// if (x) {
//   console.log("valid");
// } else {
//   console.log("invalid");
// }

// 3-

// for (let i = 1; i <= 10; i++) {
//   if (i % 2 !== 0) {
//     console.log(i);
//   }
// }

// 4-

// let numbers = [1, 2, 3, 4, 5];
// let x = numbers.filter((value) => {
//   return value % 2 === 0;
// });

// console.log(x);

// 5-

// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];
// let sum = [...arr1, ...arr2];
// console.log(sum);

// 6-
// function getDay(d) {
//   switch (d) {
//     case 1:
//       console.log("sunday");
//       break;
//     case 2:
//       console.log("monday");
//       break;
//     case 3:
//       console.log("tuesday");
//       break;
//     case 4:
//       console.log("wednesday");
//       break;
//     case 5:
//       console.log("thursday");
//       break;
//     case 6:
//       console.log("friday");
//       break;
//     case 7:
//       console.log("saturday");
//       break;
//     default:
//       console.log("invalid day");
//   }
// }
// getDay(2);

// 7-
// let arr = ["a", "ab", "abc"];
// arr.map((len) => {
//   console.log(len.length);
// });

// 8-
// function check(num) {
//   if (num % 3 == 0 && num % 5 == 0) {
//     console.log("divisible by both");
//   } else {
//     console.log("noo");
//   }
// }
// check(30);

// 9-
// let result = (num) => {
//   return num ** 2;
// };
// console.log(result(5));

// 10-
// function person(name, age) {
//   console.log(`${name} is ${age} years old`);
// }
// person("basem", 24);

// 11-
// function sum(...numbers) {
//   return numbers.reduce((acc, curr) => acc + curr ,0);
// }
// console.log(sum(1, 2, 3, 4, 5));

// 12-

// function getMes() {
//   setTimeout(() => {
//     console.log("success");
//   }, 3000);
// }
// getMes();

// 13-
// let arr = [1, 3, 7, 2, 4];
// console.log(Math.max(...arr));

// 14-
// let obj = {
//   name: "basem",
//   age: 24,
// };
// function arr(objj) {
//   return Object.keys(objj);
// }
// console.log(arr(obj));

// 15-
// let str = "the quick brown fox";
// function arr(st) {
//   return st.split(" ");
// }
// console.log(arr(str));
