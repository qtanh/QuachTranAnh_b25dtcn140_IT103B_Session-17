let age1 = localStorage.getItem("age")
console.log(age1);
let vhv = localStorage.getItem("fullName");
console.log(vhv);
let printOut = JSON.parse(localStorage.getItem("obj"))
console.log(printOut);
localStorage.removeItem("stu");
localStorage.clear();