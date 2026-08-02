// print on screen
console.log("JavaScript");



// for loop
for (let i = 1; i <= 5; i++) {
    console.log(i);
}



// while loop
let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}



// do while
let i = 6;

do {
    console.log(i);
    i++;
} while (i <= 5);



// break - fir loop
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        break;
    }
    console.log(i);
}



// continue - for loop
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        continue;
    }
    console.log(i);
}



// for...of loop 
// best for reading values in array | string
const fruits = ["Apple", "Banana", "Mango"];
for (const fruit of fruits) {
    console.log(fruit);
}



// foreach()
// best for executing a function for every element
const fruits = ["Apple", "Banana", "Mango"];
fruits.forEach((fruit) => {
    console.log(fruit);
});



// map()
// best for creating a new transformed array
const numbers = [1, 2, 3];
const doubled = numbers.map((num) => num * 2);
console.log(doubled);



// filter()
// best for elements matching a condition
const numbers = [10, 20, 30, 40];
const result = numbers.filter((num) => num > 20);
console.log(result);



// reduce()
// best for a single number value
const numbers = [10, 20, 30];
const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log(sum);



// classic loop
// best for index, break and continue
const fruits = ["Apple", "Banana", "Mango"];

for (let i = 0; i < fruits.length; i++) {
    console.log(i, fruits[i]);
}



// for...in for objects
const person = {
    name: "Manoj",
    age: 30,
    city: "Phagwara"
};

for (const key in person) {
    console.log(key, person[key]);
}



// forEach - for arrays or array of objects
const mobiles = [
    { name: "Samsung", price: 10000 },
    { name: "iPhone", price: 68000 },
    { name: "Poco", price: 25000 }
];

mobiles.forEach((mobile) => {
    console.log(`${mobile.name} - ₹${mobile.price}`);
});



// printing all element of array
const fruits = ["Apple", "Banana", "Mango"];
fruits.forEach((fruit) => {
    console.log(fruit);
});



// for...of when logic is complex
const numbers = [1, 2, 3, 4];
const result = [];

for (const num of numbers) {
    if (num % 2 === 0) {
        result.push(num * 10);
    }
}

console.log(result);



// object to array with keys
const person = {
    name: "Manoj",
    age: 30,
    city: "Phagwara"
};


Object.values(person).forEach((value) => {
    console.log(value);
});



// object to array with values
const person = {
    name: "Manoj",
    age: 30,
    city: "Phagwara"
};

Object.keys(person).forEach((key) => {
    console.log(key, person[key]);
});



// Object.entries() - most useful
const person = {
    name: "Manoj",
    age: 30,
    city: "Phagwara"
};

Object.entries(person).forEach(([key, value]) => {
    console.log(key, value);
});



// Object.fromEntries()
// array contains key-value pairs 
const arr = [
    ["name", "Manoj"],
    ["age", 30],
    ["city", "Phagwara"]
];

const obj = Object.fromEntries(arr);
console.log(obj);



// reduce()
// object from indexed array
const fruits = ["Apple", "Banana", "Mango"];
const obj = fruits.reduce((acc, fruit, index) => {
    acc[index] = fruit;
    return acc;
}, {});

console.log(obj);



// forEach()
// object from indexed array
const fruits = ["Apple", "Banana", "Mango"];
const obj = {};
fruits.forEach((fruit, index) => {
    obj[index] = fruit;
});

console.log(obj);



// reduce()
// arrays of object
const mobiles = [
    { id: 1, name: "Samsung" },
    { id: 2, name: "iPhone" },
    { id: 3, name: "Poco" }
];

const mobileObj = mobiles.reduce((acc, mobile) => {
    acc[mobile.id] = mobile;
    return acc;
}, {});

console.log(mobileObj);



// function declaration
function greeting(){
    console.log("Hello");
    
}
greeting();



// arrow function
const greeting = () => {
    console.log("Hello");
}

greeting();



// arrow function with parameters
const greeting = (a, b) => {
    console.log(a + b);
}
greeting(10, 20);



// arrow function with return
const addNums = (a, b) => {
    return a + b;
}

const result = addNums(10, 20);
console.log(result);
console.log(addNums(20, 30));



// arrow function with return
const addNums = (a, b) => a + b;

const result = addNums(10, 20);
console.log(result);
console.log(addNums(20, 30));



// teplate literal
const name1 = "manoj";
const name2 = "kumar";
const finalName = `My name is "${name1}" '${name2}'.`;
console.log(finalName);



// if else
const age = 20;

if(age > 18) {
    console.log("Can drive");
} else {
    console.log("Cannot drive");
}



// ternary operator
const age = 20;
(age >= 18) ? console.log("Can drive") : console.log("Cannot drive");



// objects
const person = {
    name: "Manoj",
    city: "Phagwara",
    age: 30,
    country: "India"
}



// create / add
person.state = "Punjab";
// read / retrieve
console.log(person.name);
console.log(person["name"]);
// update / modify
person.age = 100;
// delete
delete person.country;
// object
console.log(person);



// destructe object
const person = {
    fname: "Manoj",
    city: "Phagwara",
    age: 30,
    country: "India"
}
const{fname, city, age, country} = person;
console.log(fname)
console.log(city)
console.log(age)
console.log(country)



// spread operator - new copy
const person1 = {
    fname: "Manoj",
    city: "Phagwara",
    age: 30,
    country: "India"
}

const person2 = {...person1, fname: "Kumar", language: "German"};
console.log(person2);
console.log(person1);



// spread operator - new copy
const myNumber1 = [10, 20, 30, 40, 50];
const myNumber2 = [...myNumber1, 100, 200, 300];
console.log(myNumber2);
console.log(myNumber1);




// map() - return a new array - using curly brackets
// ()=>
const myNumber1 = [10, 20, 30, 40, 50];
const result = myNumber1.map((item)=>{
    return item * 2;
})
console.log(result);



// map() - return a new array 
// one statement - no curly and return required
// parenthesis can be avoided
const myNumber1 = [10, 20, 30, 40, 50];
const result = myNumber1.map(item=> item * 2);
console.log(result);



// filter() - return a new array - using curly brackets
// ()=>
const myNumber1 = [10, 20, 30, 40, 50];
const result = myNumber1.filter((item)=> {
    return item > 30;
})
console.log(result);



// filter() - return a new array 
// one statement - no curly and return required
// parenthesis can be avoided
const myNumber1 = [10, 20, 30, 40, 50];
const result1 = myNumber1.filter(item=> item > 30);
const result2 = myNumber1.filter(item=> item != 30);
console.log(result1);
console.log(result2);



// E-commerce filter option
const category = ['mobiles', 'laptops', 'watches', 'headphones'];
const result1 = category.filter((cat)=> cat === 'mobiles');
const result2 = category.filter((cat)=> cat !== 'mobiles');
console.log(result1);
console.log(result2);



// E-commerce filter option
// price can be used as numbers for better approach
const mobiles = [
    {mobileNme: 'samsung F2', price: '10000'},
    {mobileNme: 'apple gen', price: '32000'},
    {mobileNme: 'oppo v2', price: '28000'},
    {mobileNme: 'iphone', price: '68000'},
    {mobileNme: 'readmmi', price: '48000'},
    {mobileNme: 'poco', price: '25000'},
];

const result1 = mobiles.filter((mobile)=>mobile.price > 25000);
const result2 = mobiles.filter((mobile)=>mobile.price === 25000);
const result3 = mobiles.filter((mobile)=>mobile.price !== 25000);
console.log(result1);
console.log(result2);
console.log(result3);



// if the prices must remain strings
// explicit conversion
const result = mobiles.filter((mobile) => Number(mobile.price) >= 25000);



// reduce - returns a number - addition example
const number = [10, 20, 30, 40, 50];
const result = number.reduce((acc, cur)=>{
    return accum + curr;
})
console.log(result);



// reduce - returns a number - multiplication example
const number = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const result = number.reduce((acc, cur)=>{
    return acc * cur;
})
console.log(result);



// async await
// jsonplaceholder.typicode.com
// returns fake APIs without backend
const fetchData = async () => {
    const api = await fetch('https://jsonplaceholder.typicode.com/todos/1');
    const data = await api.json();
    console.log(data);
}
fetchData();



// fetching 100 posts
const fetchData = async () => {
    const api = await fetch('https://jsonplaceholder.typicode.com/posts');
    const data = await api.json();
    console.log(data);
}
fetchData();



// import - code to be imported
// create another js file
// inport required functions to another file
// "export default" not required for arrow function
export const sum = (a, b) => a + b;
const personName = "Manoj Kumar";
export default person;


// open new another js file
import person from '/index.js';
console.log(person);
npm init // enter in terminal
