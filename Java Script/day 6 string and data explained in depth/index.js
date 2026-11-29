  // string
// const str1 = "Rohit";
// const str2 = "Sakshi maurya";
// const str3= "Ankit Upadhayay";
// const str4= `strike is commoing 
// soon`;
// let str = "sakshi";
// console.log(str1,str2,str3,str4 ,str);
// const day = 18;
// const str5= `strike is comming on ${day}`
// console.log(str5)

// const str = `hello coder army`;
// console.log(str.length);
// console.log(str[13]);

// str[2] = "s";
// isase kuch cgange nahi hoga
// console.log(str);

// upper case
// console.log(str.toUpperCase())
// console.log(str.toLowerCase())

const str = `hello coder army`;
console.log(str.indexOf(`cod`));
// it give the index if letter is present if letter is not present then return -1

console.log(str.includes(`cod`));
// it give a true or false if letter is present then give true otherwise give false

// slice
console.log(str.slice(2,5));
console.log(str.slice(-8,-2))
console.log(str.slice(-5));

// substring
console.log(str.substring(2,5));
// it give the substring but we can not mark the negative index

const a = "sakshi";
const b ="ankit";
const c = a+b;
console.log(c);

console.log(24+"sakshi"+10)
// bydefaule it convert the 24 and 10 in a string then add
console.log(24+30+"Ankit");

console.log(str.replace("ode","iam"));
// it convert only one time whose come first
console.log(str.replaceAll("ode","iam"));
// to replace the word ode with iam every time it appears in a sentence

const user = " Sakshi  "
console.log(user.trim());
// it delete the space of starting and end of the sentence it does not 

// const names = "Rohit Mohit Suraj Rohan,";
// console.log(names.split(" "));
// console.log(names .split(","))
// 

// const now = new Date();
// console.log(now);
// isame time utc(universal time) wala dikhata hai aur hamra time 5:30 ghante aage chata hai
// console.log(now.toString());
// ye hamare system ke time ko uthata hai agar ham apne system ka time change kar denge to vo wahi time dega so hamare system par set time hai
// learn system clock 

// console.log(now.toISOString());
// console.log(now.toUTCString());
// console.log(now.toDateString());
// console.log(now.toLocaleDateString());
// console.log(now.toLocaleTimeString());
// console.log(now.toTimeString());
// console.log(now.toJSON());
// console.log(now.toLocaleString());

//  local time
// console.log(now.getDate());
// console.log(now.getFullYear());
// console.log(now.getMonth());
// console.log(now.getDay());
// // month start with 0

// const now = new Date(2025,8,20,8,25,16,125);
// console.log(now);
// console.log(now.toString());
// it generate the date and time

const now = Date.now()
console.log(now)
// it give the time and date in a milisecond
const dates= new Date(1767448873321);
console.log(dates)
console.log(dates.toString())
// ham utc time denge to current time dega 

const date = new Date(7);
console.log(date.toString());
// ye vo time aur date deta hai jab se ye start hua hai
