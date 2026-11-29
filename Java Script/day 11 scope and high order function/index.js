// scope
// global scope > accessable to everyone
// functional scope> accessable only to that function
// block level scope > accessable only to that block

// var keyword > ye global aur functional ko respect deta hai block level ko nahi deta hai
// let kayword > ye sabhi ko respect deta hai

let b=20

if(true){
    
    console.log(b)
}

function greet(){
    let c=30
    var a=90
}
greet()
// console.log(c,a)  it gave the error because let function ko respect deta to agr ham use bahar print karwayenge to vo not declare c degaand aka error dega


let global = 30

function greeting(){
    let global = 40
    function meet(){
        let global= 30
        // kyoki ye pahale apane local me khojata hai agar nahi hota to vo bahar jata hai
         console.log(global);
    }
    meet()
}
greeting()

// function createCounter(){
//     function increment(){
//         console.log("I am increment function");
//     }
//     return increment
//     // ye kuch bhi print nahi kaega kyoki kuch bhi return nahi kar raha hai
// }
// const count = createCounter()
// // console.log(count)
// count()


function createCounter(){
    let count = 0;
    function increment(){
        count++;
        return count;
    }
    return increment
    // ye kuch bhi print nahi kaega kyoki kuch bhi return nahi kar raha hai
}
const counter = createCounter()
// console.log(count)
console.log(counter())
console.log(counter())


let balance = 500

let user ={
    balance: 500,
    deposit: function(amount){
        if(tyoeofamount==="number" && amount>0){
            console.log("")
        }
            
    }
}