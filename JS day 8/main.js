import DataFetcher from './DataFetcher.js';
import { greetUser } from './utils.js';

// 1. Create a module file called 'utils.js' that exports a function named 'greetUser' 
// which takes a name parameter and returns "Hello, [name]!". Then import and use this function in another file.

//console.log(greetUser("Mohamed"));


// 2. Write a Promise that resolves after 2 seconds with the message
//  "Task completed!". Use .then() to log the result to the console.

// let pro = new Promise((resolve) => {
//   setTimeout(() => resolve(), 2000);
// });

// pro.then(() => console.log("Task completed"));

// 3. Create an async function called 'waitAndGreet' that uses setTimeout
//  with a Promise to wait 1 second, then returns "Welcome!".


// let pro = new Promise((resolve)=>{
//     setTimeout(()=> resolve(),1000)
// })
// async function waitAndGreet(pro) {
//     return await pro.then(()=> console.log("Welcome"))
// }
// waitAndGreet(pro)


// 4. Write an async function that fetches user data from 'https://jsonplaceholder.typicode.com/users/1' 
// and logs the user's name and email to the console.

// async function fetchData() {
//     const res = await fetch("https://jsonplaceholder.typicode.com/users/1")
//     const data = await res.json();
    
//    console.log(`Name: ${data.name}, Email: ${data.email}`);
    
// }
// fetchData();


// 5. Create a function that fetches the first 3 posts from 'https://jsonplaceholder.typicode.com/posts'
//  and returns only their titles as an array.

// async function fetchThree() {
    
//     const res = await fetch("https://jsonplaceholder.typicode.com/posts");
//     const data = await res.json();
//     return [data[0].title,data[1].title,data[2].title];
// }

// console.log( await fetchThree());

// 6. Create a simple timer function using Promise that counts from 1 to 3, logging each number after 1 second intervals.

// function timer() {
//   return new Promise((resolve) => {
//     let count = 1;
//     const int = setInterval(() => {
//       console.log(count);
//       if (count === 3) {
//         clearInterval(int);
//         resolve();
//       }
//       count++;
//     }, 1000);
//   });
// }
// timer();


// 7. Write a function that safely parses JSON data with try/catch. Test it with both valid JSON string
//  '{"name": "Omar"}' and invalid JSON '{name: Omar}'.

// function safeJSON(str) {
//   try {
//     return JSON.parse(str);
//   } catch (err) {
//     console.error("Invalid JSON:", err);
//     return null;
//   }
// }
// console.log(safeJSON('{"name": "Omar"}'));
// console.log(safeJSON('{name: Omar}'));


// 8. Create an async function that fetches data from 'https://jsonplaceholder.typicode.com/users/1/todos',
//  converts it to JSON, and returns the count of completed todos.

// async function getTodos() {
//   const res = await fetch("https://jsonplaceholder.typicode.com/users/1/todos");
//   const todos = await res.json();
  
//   return todos.filter(todo => todo.completed).length;
// }

// console.log(await getTodos())


// 9. Build a simple module that exports a default class called 'DataFetcher' with a method 'getUser(id)'
//  that fetches and returns user data from the JSONPlaceholder API.


// const fetcher = new DataFetcher();
// console.log( await fetcher.getUser(1))
