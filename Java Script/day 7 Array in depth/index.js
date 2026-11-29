// Array

// let marks1 = 100;
// let marks2 = 50;
// let marks3 = 40;
// let marks4 = 90;

// let marks = [100,50,40,90];

// console.log(marks)
// console.log(marks.length)

// let arr=[100,"sakshi",200,2.05,true];
// console.log(arr);
// console.log(arr[2]);

// arr[2]=90;
// console.log(arr);
// arr.push(40);
// console.log(arr)
// arr.pop();
// console.log(arr)


// jab element starting me add ya delet karna ho
// arr.unshift(10);
// arr.unshift(50);
// console.log(arr);

// delet

// arr.shift();
// console.log(arr);
// ise use karna hamare liye sahi nahi hai kyoki ki time consuming hai kyoki ye sate element ko shift karta hai


// let arr1 = [100,40,60,70];
// for(let i=0; i<arr1.length; i++){
//     console.log(arr1[i]);
// }

// dusra method hai loop ko print karane ka
// for(let num of arr1){
//     console.log(num);
// }

// let arr = [10,20,30,40];
// let arr2=arr;
// arr2.push(50);
// console.log(arr)
// ye ek hi ko point karte hai so agar ham ek array me push aur pop karenge to dono me hoga


// Object(non primitive): copy by reference hote hai
// primitive: copy by value hote hai
// const arr3 =[10,20,30,40,50];
// const ka matlb hota hai ham value ko change nahi kar sakte hai agar karenge to vo naye address ko point karne lagega aur ham array me pura array ko delet nahi kar sakte bas uske andar ke value ko chnage kar sakte hai
// const arr4 = arr3.slice(2,4);
// console.log(arr3);
// console.log(arr4)

// console.log(arr3.splice(1,3)) 
// arr3 se element trim(hata sakte hai)kar sakte hai

// console.log(arr3)
// isme ab bacge hue element honge


// const arr5 = arr3.splice(1,3,"ankit",19);
// console.log(arr3);
// iska matlb hota hai arr3 se tin element delet karo aur new element ko store kara do
// console.log(arr5)


const arr = [10,30,50,90,11];
const arr2=["sakshi",11,false];
// const arr3= arr.concat(arr2);
// console.log(arr3);
const arr4 = [30,40,60,"ankit",true];
const arr3=arr.concat(arr2,arr4);
console.log(arr3)

// spread operator
// console.arr3 = [...arr3,...arr2,...arr4];
// console.log(arr3)
// ye operator individual element ko deta hai sare ek hi row mw nahi milte hai


const names = ["alice","bob","charlie","bob","Alice","Charlie"];
console.log(names.toString());
// it give the output to remove the duble bracess

console.log(names.join(" "));
// it give the output to remove the duble braces and comma and give the space

console.log(names.lastIndexOf("bob"));
// it give the index of bob at the last time present in the array so the output is 3

console.log(names.reverse());
// give the otput in reverse format

console.log(names.includes("bob"));
// it give a true and false at the output

names.sort();
console.log(names);
// it sort the output it sort by the alphabate in the bases of accii table

// const a= [100,90,80,32,91]
// a.sort();
// console.log(a);
// it sort according to accii table by defalut it understand the number in to the string

// const num = [10,40,31,71,5,11];
// num.sort((a,b)=> a-b);

// a=10
// b=40
// a-b=10-40 = -ive num so pahale a ayega fir b ayega
// agr +ive number ata to pahale b ayega fi a

// console.log(num);
// it give the otput in the accending order

// num.sort((a,b)=> b-a);
// console.log(num );
// it give the output in the decending order

const num1= [ 10,30,[40,50,60,[80,[70,60]]],80];
// console.log(num1[2]);
// console.log(num1[2][3]);
// console.log(num1[2][3][2]);

// const a =num1.flat();
// console.log(a);
// ye sirf ek level ko hi flat karega

const b = num1.flat(2);
console.log(b);
// ye two level ko flat karta hai

const c = num1.flat(Infinity);
console.log(c);
// ye sare level ko flat kar deta hai