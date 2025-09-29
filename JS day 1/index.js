

// 1. Convert the string "258.90" to: (a) integer, (b) floating number. Store in two variables.

var str ="258.90";
var intt = Number.parseInt(str)
var floatt = Number.parseFloat(str) 

console.log(intt)
console.log(floatt)

//2. Format the number 7.45678 to exactly 2 decimal places (string) then convert it back to a number.

var num = 7.45678
var numConverted = num.toFixed(2)
numConverted = Number(numConverted)
console.log(numConverted)

// 3. Check if the value 'abc' is NaN. Also show a case where isNaN returns false for a non-number.

console.log(isNaN('abc'))
console.log(Number.isNaN('abc'))



// 4. Floating point: Show that (0.1 + 0.2) != 0.3. Produce a corrected decimal string with exactly 1 decimal place using toFixed.

var flo = 0.1 + 0.2
console.log(flo)
flo = flo.toFixed(1)
console.log(flo)

// 5. Write a function to safely parse a string that may contain trailing text (e.g. "120px") returning the integer part or null if it starts with non-digit.

function safeParse(str){
    var numm = Number.parseInt(str);
    if(Number.isNaN(numm)) return null;
    return numm;
}
console.log(safeParse("120px"))

// 6. Implement isFiniteNumber(value) that returns true only for finite numeric values (reject numeric strings, Infinity, NaN, null, etc.) WITHOUT using Number.isFinite. Provide 4 passing and 4 failing test examples (comments).

function isFiniteNumber(value) {
  return (typeof(value) === 'number' && !Number.isNaN(value) && value !== Infinity && value !== -Infinity);
}


// 7. Remove leading and trailing spaces from the string "   hello world  ".

var str = "   hello world  "
str = str.trim()
console.log(str)
// 8. Get the substring "script" from "javascript" using two different methods (slice + substring).

// var arr = [1,2,3,4,5]
// console.log(arr.forEach(function(item){
//     console.log("hello"+" " +item)
// }))
var str1 = "javascript"
console.log(str1.slice(4))
console.log(str1.substring(4))

// 9. Count how many times the letter 'a' appears in "Banana Mania" (case-insensitive).

str1 = "Banana Mania"
console.log(str1.split("a").length-1)

// 10. Write a function reverseString(s) without using array reverse (iterate backwards).

function reverseString(s){

    console.log(s.split("").reduceRight(function(acc,item){
        return acc+=item
    }))
}
reverseString("hello")

// 11. Write a function capitalizeWords(sentence) that turns "hello there friend" into "Hello There Friend".

function capitalizeWords(s){

    console.log(s.split(" ").map(function(item){
        return (item[0].toUpperCase() + item.slice(1))
    }).join(" "))
}
capitalizeWords("hello there friend")

// 12. Extract the domain (without protocol and path) from a URL string like "https://example.com/path/to/page" (result: example.com) using indexOf + slice.

var domain = "https://example.com/path/to/page";
 domain = domain.slice(domain.indexOf("/")+2)
console.log(domain.slice(0,domain.indexOf("/")))


// 13. Implement a simple substring search function naiveIndexOf(haystack, needle) that returns first index or -1 (do not call built-in indexOf inside the loop).


function naiveIndexOf(haystack, needle){
if (needle.length === 0) {
    return 0 ;
    }
  for (var i = 0; i <= haystack.length - needle.length; i++) {
    var j = 0;
    while (j < needle.length && haystack.charAt(i + j) === needle.charAt(j)) {
      j++;
    }
    if (j === needle.length) {
      return i; 
    }
  }
  return -1; 
}
console.log(naiveIndexOf("hello world", "world"))

// 14. Buggy code: var s = 'hello'; if (s.toUpperCase = 'HELLO') { console.log('match'); }  // Fix and explain issue.

var s = 'hello'; 
if (s.toUpperCase() === 'HELLO') { // any string returns true / put () and ===
    console.log('match');
 }

// 15. Create an array of the numbers 1..5, then push 6 and unshift 0.
var arr = [1,2,3,4,5];
arr.push(6);
arr.unshift(0);
console.log(arr);

// 16. Remove the last element and store it. Remove the first element and store it.

var l = arr.pop();
var f = arr.shift();
console.log(f, l);
console.log(arr);
// 17. Use slice to copy the first 3 elements of [10,20,30,40,50] into a new array.

var arr = [10,20,30,40,50];
var cp = arr.slice(0,3);
console.log(cp);

// 18. Use splice on [1,2,3,4,5] to remove 3 and 4 and insert 'a','b'. Result should be [1,2,'a','b',5].

var a = [1,2,3,4,5];
a.splice(2,2,'a','b');
console.log(a);

// 19. Demonstrate the difference between slice and splice on the same starting array (show original after each).
var b = [1,2,3,4,5];

var sliced = b.slice(1,4); 
console.log(sliced);
console.log(b);      

var spliced = b.splice(1,3);
console.log(spliced); 
console.log(b);  

// 20. Create a sparse array by assigning index 7 on a fresh [] then log length.

var sparse = [];
sparse[7] = 'x';
console.log(sparse.length);

// 21. Write a function compact(array) that returns a new array without falsy values (manual loop, no filter).

function compact(arr) {
  var res = [];
  for (var i = 0; i < arr.length; i++) {
    var v = arr[i];

    if (v !== false && v !== 0 && v !== "" && v !== null && v !== undefined && !(typeof v === "number" && isNaN(v))) {
      res.push(arr[i]);
    }
  }
  return res;
}

console.log(compact([0,1,false,2,"",3,null,undefined])); 


// 22. Implement a manual array clone deepClone1D(a) for a 1D array without using slice/concat .

function deepClone1D(a) {
  var clone = [];
  for (var i = 0; i < a.length; i++) {
    clone[i] = a[i];
  }
  return clone;
}

// 23. Map [1,2,3] to their squares using map.

var arr = [1,2,3]
console.log(arr.map(function(n){
  return n*n;
}))

// 24. Filter [5,10,15,20] to keep values >= 12.
arr = [5,10,15,20]
console.log(arr.filter(function(n){
  return n >= 12
}))

// 25. Reduce [2,4,6] to product.

arr = [2,4,6]
console.log(arr.reduce(function(acc, n){
  return acc*n
},1))

// 26. Implement arraySum(a) using reduce; then implement arraySumLoop(a) using a for loop. Confirm outputs equal.
function arraySum(a){

  return a.reduce(function(acc , n){
    return acc+=n
  },0)
}
function arraySumLoop(a) {
  let sum = 0;
  for (let i = 0; i < a.length; i++) sum += a[i];
  return sum;
}

console.log(arraySum([2,4,6]))
console.log(arraySumLoop([2,4,6]))


// 27. Given ['Ali','Sara','Kareem'] produce ['A','S','K'] (first letters) without using map (use for loop).

var arr = ['Ali','Sara','Kareem'];
var res = [];
for (var i = 0; i < arr.length; i++) {
  res.push(arr[i].charAt(0));
}
console.log(res);

// 28. Implement unique(a) returning new array with duplicates removed (no ES6 Set). Complexity target: O(n^2) acceptable; comment how to improve.

function unique(a) {
  var res = [];
  for (var i = 0; i < a.length; i++) {
    if (res.indexOf(a[i]) === -1) { 
      res.push(a[i]);
    }
  }
  return res;
}// improve using set or map
console.log(unique([1,2,2,3,1,4]));

// 29. Flatten one level: flatten1([1,[2,3],[4],5]) => [1,2,3,4,5] without using concat inside a loop (manual pushing and detection of Array).

function flatten1(arr) {
  var res = [];
  for (var i = 0; i < arr.length; i++) {
    if (arr[i] instanceof Array) {
      for (var j = 0; j < arr[i].length; j++) {
        res.push(arr[i][j]);
      }
    } else {
      res.push(arr[i]);
    }
  }
  return res;
}
console.log(flatten1([1,[2,3],[4],5]));

// 31. Create object person with name and age; add a new property city after creation.

var person = {
   name: "Mohamed",
    age: 22 
  };
person.city = "Cairo";
console.log(person);

// 32. Access a property via bracket notation with a dynamic key variable.

var key = "age";
console.log(person[key]);

// 33. Write function countKeys(obj) returning number of own enumerable properties (use for-in).

function countKeys(obj) {
  var count = 0;
  for (var k in obj) {
    if (obj.hasOwnProperty(k)) {
      count++;
    }
  }
  return count;
}
console.log(countKeys(person));

// 39. List (as comments) 5 different values that coerce to false in ES5.

//
// false, 0 , "", NaN, null, undefined
//


// 40. safeToBoolean(v): return true only if v is strictly true, 'true', 1, or '1'; else false.

function safeToBoolean(v) {
  return (v === true || v === 'true' || v === 1 || v === '1');
}

// 41. Create a Date for Jan 1, 2025 00:00 local.

var d = new Date(2025, 0, 1, 0, 0, 0);
console.log(d);


// 42. Get the current year from new Date().
var year = new Date().getFullYear();
console.log(year);

// 43. Write function daysBetween(d1, d2) returning whole day difference (ignore DST intricacies; ms/(1000*60*60*24)).

function daysBetween(d1, d2) {
  var ms = Math.abs(d2.getTime() - d1.getTime());
  return Math.floor(ms/(1000*60*60*24));
}
console.log(daysBetween(new Date(2025,0,1), new Date(2025,0,10))); // 9

// 44. Generate a random integer 1..100.

console.log(Number.parseInt((Math.random()*100)+1))

// 45. Round 4.567 to nearest integer, round down, and round up (three results).

console.log(Math.round(4.567)); 
console.log(Math.floor(4.567)); 
console.log(Math.ceil(4.567));

// 46. randomIntArray(n, min, max): return array of length n with random ints (loop + push).

function randomIntArray(n, min, max) {
  var res = [];
  for (var i = 0; i < n; i++) {
    var v = Math.floor(Math.random() * (max - min + 1)) + min;
    res.push(v);
  }
  return res;
}
console.log(randomIntArray(5, 10, 20));

// 56. parsePriceList(str): Given "Apple:2.50;Orange:1.75;Banana:3" return object {Apple:2.5, Orange:1.75, Banana:3} (strings to numbers).

function parsePriceList(str) {
  var obj = {};
  var keys = str.split(";");
  for (var i = 0; i < keys.length; i++) {
    var p = keys[i].split(":");
    obj[p[0]] = parseFloat(p[1]);
  }
  return obj;
}
console.log(parsePriceList("Apple:2.50;Orange:1.75;Banana:3"));

// 57. filterAndSortNumbers(mixedArray): keep only finite numbers then sort ascending (provide sample input and output). Use a numeric compare fn.

function filterAndSortNumbers(mixedArray) {
  var arr = [];
  for (var i = 0; i < mixedArray.length; i++) {
    var v = mixedArray[i];
    if (typeof v === "number" && isFinite(v)) {
      arr.push(v);
    }
  }
  arr.sort(function(a, b) { return a - b; });
  return arr;
}
console.log(filterAndSortNumbers( [3, "7", NaN, 10, -2, undefined, Infinity, 5]));
