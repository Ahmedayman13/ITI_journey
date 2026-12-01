
function greet (name, greeting = "Hello"){
    console.log(`${greeting} ${name}`) 
}
greet("Ahmed","Hey")
greet("Ahmed")
/////////////////////////////////////////////////////
 function deepCopyObject(obj){
    const newObj = structuredClone(obj)
    newObj.copied=true
    return newObj 
}
function shallowCopyObject (obj){
  return newObj = {...obj,copied:true}
}

const student = {
    name: "ahmed",
    age: 26,
    status: "single"
}

const student2 = deepCopyObject(student)
const student3 = shallowCopyObject(student)

console.log(student2)
console.log(student3)

/////////////////////////////////////////

function concatenateStrings(del,...strings){
  return strings.join(del) 
    
}

const names = ["Ahmed", "Ayman","Awad", "Elsayed","Tantawy"]

const concated = concatenateStrings("-",...names)
console.log(concated)
/////////////////////////////////////////////////
const person = { name: "Alice", address: { street: "123 Main St", city: "Los Angeles", country: "USA" } }

function printAdress (per){
   let {address:{city}} = per
   console.log(city)
}

printAdress(person)
/////////////////////////////////////////////////////////////////////
let arr = ["Orange", 10, 3, 7, "Apple", 60, "Banana", 23, "Mango", 8];
function printEven(arr){
    console.log(arr.filter(elm=>typeof(elm)==="number").filter(num=>num%2===0))
}
printEven(arr)

function returnIndex(arr){
    const words = arr.filter(elm=>typeof(elm)==="string")
    console.log("Index in filtered Array:",words.findIndex(word=>word.startsWith("A")),"Index in main array:",arr.findIndex(word=> typeof word ==="string" &&word.startsWith("A")))
    
    
}

returnIndex(arr)
//////////////////////////////////////////////////////////////////////////


const studentsNames = new Set(["Ahmed","Ibrahim","Abdullah","Abdullah"])

console.log(studentsNames)

// it will accept but only view on value of them 

console.log(...studentsNames)

for (let name of studentsNames){
    console.log(name)
}

// set is iterable 

////////////////////////////////////////////////////////////////////////
const drop = new Map([
  ["ahmed", { Grades: [
    { Coursename: "JavaScript", Grade: "Excellent" },
    { Coursename: "Jquery", Grade: "Excellent" },
    { Coursename: "CSS", Grade: "Excellent" }
  ]}],
  ["ibrahim", { Grades: [
    { Coursename: "JavaScript", Grade: "Good" },
    { Coursename: "Jquery", Grade: "V.Good" },
    { Coursename: "CSS", Grade: "Excellent" }
  ]}],
  ["hany", { Grades: [
    { Coursename: "JavaScript", Grade: "V.Good" },
    { Coursename: "Jquery", Grade: "Excellent" },
    { Coursename: "CSS", Grade: "Good" }
  ]}]
]);

for (const [name, data] of drop) {
  console.log(name);
  for (const { Coursename, Grade } of data.Grades) {
    console.log(Coursename, Grade);
  }
}

const droplist = document.getElementById("students");
const info = document.getElementById("info");

for (const [name] of drop) {
  const option = document.createElement("option");
  option.textContent = name;
  droplist.append(option);
}

function show() {
  info.innerHTML = ""; 
  for (const { Coursename, Grade } of drop.get(droplist.value).Grades) {
    const p = document.createElement("p");
    p.textContent = Coursename + ": " + Grade;
    info.append(p);
  }
}

droplist.addEventListener("click", show);
show();