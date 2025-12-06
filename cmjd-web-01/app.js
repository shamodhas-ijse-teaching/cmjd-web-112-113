let var1 = 100 // number
var1 = 90

const var2 = 100
// var2 = 90 wrong

var var3 = 100

let var4 = 10 // number
let var5 = "Hello" // string

// no type safti
var5 = 10

// JS
// Frontent, Backend
// FE - React, Angular
// BE - Node + express
// Mobile dev - React Native
// -----------------

// Frontent

// Functions

function func1() {
  // this is a function
}

function func2(parm) {
  // this is a function
  // parm - paramiter
  if (parm) {
    console.log(parm)
  } else {
    console.log("Hello, no prams")
  }
  //
  return parm ? parm : ""
}

func1()
func2()
const retVal = func2("Hello")

// arrow functions
// () => {}
const fun3 = (parm) => {
  return ""
}
let fun4 = (parm) => {}
var fun5 = (parm) => {}

fun3()
const returnVal = fun3("Hello")

// Arrays
let arr1 = []
let arr2 = ["Apple", "Banana", "Orange"]
// arr2 lenght 3

arr2.push("Temp")
// arr2 lenght 4

// arr2.length

let arr3 = ["String", 100, true]

// Objects
let obj1 = {}

let obj2 = {
  name: "shamodha",
  age: 18,
  isAdmin: true
}

let obj3 = {
  name: "sample",
  age: 24,
  isAdmin: false
}

// obj2.name
// obj2.age

// Destructuring
const { name, age, isAdmin } = obj2 // const name = obj2.name


// Loops
// for loop
for (let i = 0; i < 5; i++) {
  console.log(i)
}

// while loop
let i = 0
while (i < 5) {
  console.log(i)
  i++
}

// http://localhost:5500/
