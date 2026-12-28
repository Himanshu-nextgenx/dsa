// undiefined is a value but not defined is an error 

// q1 - sum of two number 


// let a = 10;
// let b = 20;

// console.log(a+b)

// diff bw number and string 

// "10" + "1" = "101" // string concatenation
// 10 + 1 = 11 // number addition

// let a = 10;
// let b = "11";
// console.log(a+b , typeof(a+b)) // 1011 string
// it is know as concatenation

// let a = 10;
// let b = "11";
// console.log(a-b , typeof(a-b)) // -1 number
// // it is know as type coercion

// let a = 10;
// let b = 20

// console.log(" sum of 10 and 20" +a+b) // it prints sum of 10 and 20 is 10 20 because of concatenation because sum of 10 and 20 performs addition eith a then a becomes string and afgert than b it gives 1020 because of concatenation
// // to avoid this we can use brackets

// console.log(" sum of 10 and 20 is " + (a+b)) // it prints sum of 10 and 20 is 30 because of brackets it performs addition first then concatenation

// let age = Number(prompt("Enter your age"));

// console.log(age, typeof(age))

// swapping the variables 
let a = 10;
let b = 20;

let c = a; 
a=b;
b=c;

console.log(a,b)