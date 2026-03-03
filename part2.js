// 1-
// foreach

/*
return undefind
This method works only on arrays.
It doesn't support ( break or continue).

use forEach
(

مش محتاج اوقف ال  loop
مش بستخدم async
)
*/

// for of
/*
Loop is a modern tool that works on any Iterable (Array – String – Map – Set).
You can use (break and continue).


use for of
(
محتاج break أو continue
عايز اتجكم ف ال  loop
بتستخدم async/await
)
*/
////////////////////////////////////////////////////////////////////////////////////

// -2

// Hoisting
/*
JavaScript raises each declaration variable above the scope.
console.log(x); // undefined
var x = 5;
*/

// (TDZ)

/*
It's happening (let - const)
الفترة بين بداية البلوك وتعريف المتغير لو استخدمت المتغير فيها هيطلع ايرور

console.log(a); // ReferenceError
let a = 10;
*/

// 3-

// ==
/*
compare to only value 
بيعمل Type Coercion
*/

// ===
/*
compare to value and datatype
*/

////////////////////////////////////////////////////////////////////////////////////

// 4-

// try catch

/*
 ال try بحط فيه الكود بتاعي عادي وفي حاله في ايرور ف بيروح لل catch ك parameter

 لو Promise اترفضت ومفيش try-catch
هيحصل Unhandled Promise Rejection
*/

////////////////////////////////////////////////////////////////////////////////////

// 5-

//  type conversion

/*
You manually convert from one type to another using built-in functions.
console.log(Number("10")); //10

*/

// type coercion

/*
JavaScript automatically converts types when needed.
console.log("5" - 2); // 3

here 
one of the operands is a string, JavaScript coerces the other to a string and **concatenates** them.
console.log("5" + 2); // 52
*/
