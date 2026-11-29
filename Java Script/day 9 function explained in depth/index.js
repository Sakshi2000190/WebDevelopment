// function greeting(){
//     console.log("hello sakshi i am the ai assistent");
//     return 10
// }

// greeting();
// console.log(greeting())
// function ko call karta hai aur isame ham function ke phle call kar sakte hai

// function ka use ham isaliye karte hai taki baar baar ek hi code ko na likhe



// function addNumber(num1, num2,num3=0,num4=0){
//     const sum= num1+num2+ num3+num4;
//     console.log(sum)
// }
// greeting()
// addNumber(3,4);
// addNumber(5,6)
// addNumber(3,4,5,6)
// it pic a only two number of the function and print when you want to add all 4 number so write the num3 and num4 in a number and starting intialise with 0
// but this function is not a good it consume the time more because agar aur number badhayenge to hame aur parameter pass karna hoga so ye sutable tarika nahi bai number ko likhane aur add karane ka iska use basically small number adition me karte hai




// rest operator is most important to the large amount of data isame bahut sari value hoti to ye ise catch karta hai
// function addNumber1(...num){
//     console.log(num)
//     let sum=0
//     for(let n of num){
//         sum +=n
//     }
//     console.log(sum)
// }
// addNumber1(3,4);
// addNumber1(5,6)
// addNumber1(3,4,5,6)


// const arr=[10,20,40,50,70];
// const [first,second,...num]= arr;
// console.log(first,second,num)

// spread operator directly object ke upper ya normal code ke upper laga sakte hai jab hame indivisual number chahiye do arr ka
// const arr2 =[30,50,60,70];
// console.log(...arr,...arr2)


// function expression
const addNumber=function(num1,num2){
    return num1+num2;
}
console.log(addNumber(3,4))
// is function me ham pahale function ko call kar nahi sakte hai

// arrow function
const addNumber1= ()=>{
    console.log("hello")
}
addNumber1()

// agar ham parameter pass karte hai arrow function me tab
const addNumber2= (num1,num2)=>{
    return num1+num2;
}
console.log(addNumber2(3,5))

// aur method hai srrow function ka
const addnumber=(num1,num2)=> num1+num2
console.log(addnumber(6,7))

// const squarNumber =(num)=>num+num;
// console.log(squarNumber(2,3))
var num = "hello everyone"
console.log(num)
let num1 = "sakshi maurya"
console.log(num1)
// agar ek hi parameter hai to small braces lahane ki jarurt bhi nahi hai
const squarNumber =num=>(num+num);
console.log(squarNumber(2,3))  

// IIFE immideate invoke function
// (function number(){
//     console.log("hello")
// })();

// (()=>{
//     console.log("hi")
// })();

// function callback
// function greet(){
//     console.log("hello sakshi")
// }

// function meet(){
//     console.log("i am going to meet someone")
//     Callback();
    // ye greet ko call kar dega turant fir callback()ke niche jo bhi likha vo tab chalega
    // console.log("hello jii")
// }
// meet(greet);
// ye pahale meet wale function ko call karega fir greet wale function ko call karega

// meet(greet())
// ye pahale greet waale function ko call karega fir meet wale function ko call karega



function blinkitOrderPlaced(){
    console.log("we have started packing your order ")
}
function zomatoOrderplaced(){
    console.log("we have started prepairing your food")
}
function payment(amount , callback){
    console.log(`${amount} payment has initilised`)
    callback();
}
payment(500, zomatoOrderplaced)
payment(300, blinkitOrderPlaced)
