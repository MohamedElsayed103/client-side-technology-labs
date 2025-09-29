
// 1. Predict (in comments) the output order of this code, then run to verify.
//    console.log(a()); 
//    var b = function(){ return 'B'; };
//    function a(){ return 'A'; }
//    console.log(b());
//    After verifying, explain (one short line) why a works before definition and b does not.


//console.log(a()); will return "A"
//console.log(b()); Error 
// a is a function that hoisted with the body, but b is undefined at first.  



// 2. Rewrite a function declaration sum(a,b) into a function expression stored in a variable named add and confirm both produce same result for (3,4).

function sum(a,b){
    return a+b;
}

var add = function(a,b){
    return a+b; 
};

console.log(sum(3,4)); 
console.log(add(3,4)); // both works proberly, returns 7

// 3. Create a named function expression assigned to var factorial. Use the internal name ONLY for recursion. Log factorial(5). Show (comment) that the internal name is not global.

var fact = function factorial(n){
    if(n <= 1){
        return n;
    }
    return n* factorial(n-1);
}
console.log(fact(5))

// 4. Write a function showInfo that logs arguments.length and each argument. Call it with 0, then 2, then 5 arguments.

function showInfo(){
  console.log(arguments.length);
  for(let i=0;i<arguments.length;i++){
    console.log(arguments[i]);
  }
}
showInfo();
showInfo('x','y');
showInfo(1,2,3,4,5);


// 5. Write a function mutate(x,y) that changes x and y inside and shows arguments[0] / arguments[1] before and after. Explain result in a comment.

function mutate(x,y){
  console.log(arguments[0], arguments[1]);
  x = 3;
  y = 4;
  console.log( arguments[0], arguments[1]);
}
mutate(1,2);
// arguments reflect old values (1,2) to new values assigned (3,4).

// 6. Implement sumAll() using only the arguments object (no arrays) to total all numeric arguments. Test sumAll(2,5,3) and sumAll().

function sumAll(){
  let sum = 0;
  for(let i=0;i<arguments.length;i++){
    sum += arguments[i];
  }
  return sum;
}
console.log(sumAll(2,5,3)); // 10
console.log(sumAll()); 


// 7.  Implement sumAll() using only the arguments object but with the Array method reduce.

function sumAll(){

  return Array.from(arguments).reduce((acc, n) => acc + n, 0);
}

console.log(sumAll(2,5,3)); // 10

// 8. Write describeValue that returns different strings based on number of args: 0 -> 'none', 1 -> 'one:'+val, 2 -> 'two:'+a+','+b else 'too many'.

function describeValue(){
  if(arguments.length===0) return 'none';
  if(arguments.length===1) return 'one:'+arguments[0];
  if(arguments.length===2) return 'two:'+arguments[0]+','+arguments[1];
  return 'too many';
}

// 9. Create an array funcs of three small anonymous functions that transform a number. Apply them in order to start = 10 (loop). Log final result.

const funcs=[
    n=>n+1,
    n=>n*2,
    n=>n-3
];
let start=10;
for(const func of funcs) {
    start=func(start);
}
console.log(start); // 19



// 10. Write makeMultiplier(factor) returning a function(n) that multiplies. Create double and triple; test with 7.

const makeMultiplier=factor=>n=>n*factor;

const double=makeMultiplier(2);
const triple=makeMultiplier(3);

console.log(double(7)); // 14
console.log(triple(7)); // 21

// 11. Implement once(fn) runs fn only first time, returns its return value. Test with a function that logs and returns a string.

function once(fn){
    let done = false
    return function(uName){
        if(!done){
            done= true;
            return fn(uName)
        }
    }
}

const test=once(()=>{
    console.log('mohamed');
    return 'Elsayed'; 
});

console.log(test()); // mohamed Elsayed
console.log(test()); // undefined

// 12. (Bonus) Modify once so subsequent calls return the FIRST result (like a memo of zero-arg function). Keep original version comment above for comparison.

// 13. (Bonus) Implement makeCounter(start) that returns { inc: fn, dec: fn, value: fn }. State stays private. Demonstrate two independent counters.

const makeCounter= (start)=>{
  let val=start;
  return {
    inc:()=>val += 1,
    dec:()=>val -=1,
    value:()=>val
  };
};
const c1=makeCounter(0);
const c2=makeCounter(5);
c1.inc()
console.log(c1.value());
c2.dec();
console.log(c2.value());

// 14. makeAdder(start) returns a function that adds its argument to internal total and returns current total each call. Demonstrate separate instances.

const makeAdder=start=>{
  let total=start;
  return n=>(total+=n);
};
const a1=makeAdder(0);
const a2=makeAdder(10);
console.log(a1(5));
console.log(a2(3));
// 15. (Bonus) Implement memoize1(fn). Show it caches slowSquare(9) twice (timing optional comment).

// 16. (Bonus) Implement memoizeN(fn) that supports any number of primitive args by joining them with '|' as a key. Show with add3(a,b,c).

// 17. Make object user with name and method sayHi logging 'Hi NAME'. Call sayHi, then assign var f = user.sayHi; call f(). Explain (comment) output difference.

const user={
  name:'Ali',
  sayHi(){ console.log(`Hi ${this.name}`); }
};
user.sayHi(); // Hi Ali
var f=user.sayHi;
f(); // Hi

// f name is undefined 



// 18. Re-use sayHi but call it with another object { name: 'Sara' } using two different ways.

user.sayHi.call({name:'Sara'});
user.sayHi.apply({name:'Sara'});

// 19. Create greeter.greet(greeting,sign). Use apply to invoke it on { name: 'Ali' } with 'Hello','!'.

const greeter={
  greet(greeting,sign){
    console.log(`${greeting} ${this.name}${sign}`); 
}
};
greeter.greet.apply({name:'Ali'},['Hello','!']);

// 20. Bind greet to { name:'Lara' } as greetLara (no preset greeting). Call with different greetings.

const greetLara=greeter.greet.bind({name:'Lara'});
greetLara('Hi','!');

// 21. Bind greet to produce a sayHello(obj) that always uses greeting 'Hello' but variable sign(!,*,!!,<#).

const greet=(g,s)=> console.log(`${g} ${this.name}${s} `);

const sayHello=greet.bind(null,'Hello');

sayHello.call({name:'Omar'},'!');

// 22. Use slice inside a function to convert its arguments(remember it is an array like) to a real array and log reversed copy without mutating original.

function slice() {
  const arr = [...arguments];
  console.log(arr.slice().reverse());
}
slice(1,2,3);

// 23. Given arr = [5,2,11,7] find max WITHOUT loop using max(). Then show an alternative with a loop.

const arr=[5,2,11,7];
console.log(Math.max(...arr));
let max=arr[0];
for(const n of arr) if(n>max) max=n;
console.log(max);

// 24. Demonstrate calling Math.max with individual numbers using call and explain why apply is better.

console.log(Math.max.call(2,1,5,3));
// apply used with arrays , call with individual values 

// 25. Convert string concatenation 'User: '+name+' Age: '+(age+1) into a template literal equivalent.

let name='Ali', age=20;
console.log(`User: ${name} Age: ${age+1}`);

// 26. Create a multi-line template with variables title and body and log it; show classical \n build version for contrast.

const title='title', body='Body';

console.log(`${title}
---
${body}`);
console.log(title+'\n---\n'+body);

// 27. Write a block with var i and let j inside if(true) and log both inside and outside. Comment which leaks.
if(true){
  var i=1;
  let j=2;
  console.log(i,j);
}
console.log(i);
//console.log(j); // error

// 28. Write code that tries to log x before let x = 5;.

// console.log(x); // ReferenceError
let x=5;

// 29. Show that pushing to a const array works but reassigning it does not (comment error you would get if attempted—do not actually break execution).

const arr2=[1,2];
arr2.push(3);
// arr2=[9]; // error

// 30. Rewrite a normal function square(n) { return n*n; } as arrow in three forms: full body, concise, inline in map over [1,2,3].

const square1=n=>{ return n*n; };
const square2=n=>n*n;
console.log([1,2,3].map(n=>n*n));

// 31. Create object timer with count:0 and method startClassic using setInterval(function(){...}) and startArrow using setInterval(()=>{...}). Show difference in how this works (stop after a few increments using clearInterval).

// 32. Write an arrow function that returns an object {v:10}. Show the need for parentheses.

const f2=()=>({v:10});
console.log(f2());

// 33. Give one example where arrow is a bad choice (e.g., method needing dynamic this).

const objBad={
  n:1,
  inc:()=>this.n++ // wrong: this is global
};

// 34. Start with function greet(name){ return 'Hi '+name+'!'; } Convert to arrow function using Const not let ya habeby :).

const greet2=name=>`Hi ${name}!`;
console.log(greet2('Ali'));

// 35. Build pipeline functions: add2, times3, minus1 (all arrows). Write runPipeline(n, fnsArray) that loops through and applies each. Test runPipeline(5, [add2,times3,minus1]).

const add2=n=>n+2, times3=n=>n*3, minus1=n=>n-1;
const runPipeline=(n,fns)=>fns.reduce((acc,f)=>f(acc),n);
console.log(runPipeline(5,[add2,times3,minus1]));

// 36. (write answers BEFORE running):
//     var obj = { n: 1, inc: function(){ this.n++; return this.n; } };
//     var inc = obj.inc;
//     console.log(obj.inc());
//     console.log(inc()); 
//    Explain both lines.

const obj={ n:1, inc(){ this.n++; return this.n; } };
const incFn=obj.inc;
console.log(obj.inc()); // 2
console.log(incFn()); // NaN

// 37. Create many counters in a loop (e.g. 1000) and store them in an array. Comment on potential memory considerations of large closure arrays.

const counters=Array.from({length:1000},()=>makeCounter(0));

// 38. Write safeFirst() that returns undefined if called with zero args else return array of the args.

const safeFirst=(...args)=>args.length?args[0]:undefined;

// 39. factory(namesArray) returns object with a counter function for each name (all independent). Example: var counters = factory(['a','b']); counters.a(); counters.b();

const factory=names=>{
  const obj={};
  for(const name of names){
    let count=0;
    obj[name]=()=>++count;
  }
  return obj;
};
const counters2=factory(['a','b']);
console.log(counters2.a(), counters2.b());

// 40. Write 2 things that were new or tricky today (comment).
 
// 1. Arrow functions’ lexical this can be dangerous in methods.
// 2. Function declarations vs. expressions hoisting difference.
