// key value paire

// const user ={
//     name:"sakshi",
//     age:20,
//     emailId:"sakshi@gmail.com",
//     amount:3400
// }
// behind the seen ye value ko string ke form me store karta hai
// console.log(user);
// console.log(typeof user);
// console.log(user.age);

// update
// user.aadhar=1347;
// user.amount=300 n
// console.log(user);

// delet
// delete user.emailId;
// console.log(user);

// console.log(user["name"]);
// console.log(user["age"]);
// value bydefault store in the form of string

// const user ={
//     name:"sakshi",
//     age:20,
//     emailId:"sakshi@gmail.com",
//     amount:3400
// }

// const user1 =user;
// user1.age= 90;
// console.log(Object.keys(user));
// in object if we upadte the second value then the first value also we updated

// console.log(Object.keys(user));
// it give only the key

// console.log(Object.values(user))
// it give only the values

// console.log(Object.entries(user))
// it give the both key and values also

// for(let keys in user){
//     console.log(keys)
    // it give only the key
    // console.log(keys,user[keys])
    // it give the both
// }
// const name = user.name;
// const age = user.age;
// console.log(name,age)

// object destructuring means we take the two value of object
// const {name,age,amount} =user;
// console.log(name,age,amount);

// const arr =[10,20,300];
// const [first,second]=arr;
// console.log(first,second);
// it give the two value into the array

// it is use in array
// const temparr= Object.keys(user)
// console.log(temparr)
// for(let keys of Object.keys(user)){
//     console.log(keys)
// }

// for(let values of Object.values(user)){
//     console.log(values)
// }
// it print the value


// for(let values of Object.entries(user)){
//     console.log(values);
//     console.log(values); 
// }

// const name = user.name;
// const age = user.age;
// console.log(name);
// console.log(age);

// for(let [keys,values] of Object.entries(user)){
//     console.log(keys,values);
// }



// const user ={
//     name:"sakshi",
//     age:20,
//     emailId:"sakshi@gmail.com",
//     amount:3400,
//     greeting : function(){
//         console.log(`strike is comming on 18 october ${user.name}`);
// jab ham user2 me user.greeting ko call karte hai to ye user keyword purane wale value ko hi refer karta hai isliye ham this keyword kause karte hai jisase ye new key value ko refere kare
        // use the this keyword because it store the reference 
        // console.log(`strike is comming soon ${this.name}`)
        // it store the value of key so this.name give the sakshi this keyword usi ko refere karta hsi jisane call kiys ho
        // return 20;
    // }
// }

// const va = user.greeting();
// console.log(va);

// const user2={
//     name:"Ankit",
//     account :201

// }
// user2.greeting = user.greeting;
// user greeting ki value user2 me chali jayegi and jo return value kar raha hai vo de dega so isame 20 kar raha hai to greeting:20 ayega
// console.log(user2);

// user2.greeting()
// const va2=user.greeting()
// console.log(va2)


const user ={
    name:"sakshi",
    age:20,
    emailId:"sakshi@gmail.com",
    amount:3400,
    address: {
        city:"jaunpur",
        state: "utter pradesh"
    }
    
}

console.log(user.address)
console.log(user.address.city);
const user2 ={...user};
// ye same copy karega user ki agar ham user2 me update karte hai to user me bhi update hoga isliye ham spread operator ka use karte hai jisase ham user2 me update karte hai to user me koi update nahi hota

user2.address.city ="Dawarka"
console.log(user);
user2.name= "ankit";
console.log(user2);




//object distructuring
const student={
    name :"sakshi",
    age:20,
    id:44

}
const {name,age}=user
console.log(name)
console.log(age)

const {name:personName}=user
console.log(personName)