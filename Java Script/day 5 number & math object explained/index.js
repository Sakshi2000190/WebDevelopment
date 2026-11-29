// number
let a= 10;
let b= 20;
let c=b.toFixed(1);
console.log(c);
console.log(typeof(c));
// its type is string and it give the one number after decimal like 20.0

// console.log(b.toPrecision(5));
// it pick the 5 value
// console.log(b.toString());

// let d= new Number(20);
// console.log(d);
// let e= new Number(20);
// console.log(d==e);
// it throw the false beacuse both number reference the different number so both number does not same

// let e=d;
// console.log(d==e);
// it give the true because both number reference the same object

// console.log(Boolean(new Number(0)));
// console.log(Boolean(new Number(null)));
// it give the both true beacuse if the object any number then convert into boolean is always give true reference means any address if the address is empty then give the true

// console.log(Boolean(null));
// it give the false beacause reference does not declare

// non premitive: reference base par compare hoga
// premitive: copy by the value


console.log(Math.abs(-4))
// abs = absolute value it conver negative value to positive value
console.log(Math.PI);
console.log(Math.cos(0))
console.log(Math.log(1))
console.log(Math.LN10);
console.log(Math.ceil(2.3))
// it give the upper value so give the 3
console.log(Math.floor(2.3));
// it give the lower value 2

console.log(Math.log10(20));
console.log(Math.max(20,30,40,1234,5678))
console.log(Math.min(39,20))
console.log(Math.random());
// it generate the value between 0 and 1 where 0 is included but 1 is not included

console.log(Math.floor(Math.random()*10));
// give the value in the range of 0 to 9 and floor remove the decimal number like 2.78 the give the only 2 we write the any number in place of 10
 console.log(Math.floor(Math.random()*11)+1)
//  it give the value 1 to 10 we write the any number in place of 10 and 1

// (Math.floor(Math.random()*(max-min+1))+min)

// OTP Generate 4 digit: 1000-9999
console.log(Math.floor(Math.random()*(9999-1000+1))+1000);


function greet(a,b){
    return a+b
}
console.log(greet(5,9))