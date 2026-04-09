// let jsonString = `{"name":"Ayush","age":22,"city":"Delhi"}`;
// let jsonObject = JSON.parse(jsonString);
// console.log(jsonObject.name); 

// for IN loop
// let student = {
//     NAME: " Ayush",
//     AGE: 22,
//     Course: "btech"
// };
// for(let key in student) {
//     console.log(key + ": " + student[key]);     
//     } 

// For off loop

let numbers = [10,20,30,40,50];
for(let num of numbers) {
    console.log(num);
}  



function getData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve('Data Received');
        }, 2000);
    });
}


// Error Handling errors are handled using try-catch blocks in JavaScript. The try block contains code that may throw an error, while the catch block handles the error if it occurs
try {
    let x = y + 10;
}catch(error) {
    console.log("Error occured") ;
}

// Local Storage 
localStorage.setItem("username", "Ayush"); // storage data
let username = localStorage.getItem("username"); // retrieve data
console.log(username); // remove data


