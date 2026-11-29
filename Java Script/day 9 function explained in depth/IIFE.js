//  immediately Invoke Function Expression
// (function () {
//     console.log("hello, i am an IIFE")
// })();

// variable protection
(function () {
    let x=10;
    console.log(x);

})();
// console.log(x);

// IIFE with parameters
(function (name) {
    console.log("hello" + name);
})("sakshi")

// Arrow function IIFE

(() => {
  console.log("arrow IIFE chal gaya")
}) ();