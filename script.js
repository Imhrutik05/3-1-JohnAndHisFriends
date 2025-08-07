/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
  //Write your code here , just console.log
  const devMap = arr.map((element) => {
    if (element.profession === "developer"){
      return element.name;
    }
    else {
      return null;
    }
  }).filter((name) => name != null);
  console.log(devMap);
}

function PrintDeveloperbyForEach() {
  //Write your code here , just console.log
  const devForEach = [];
  arr.forEach((element) => {
    if (element.profession === "developer"){
      devForEach.push(element.name);
    } 
  });
  console.log(devForEach);
}

function addData() {
  //Write your code here, just console.log
  let newObj = {id:4, name:"susan", age:"20", profession:"intern"};

  arr.push(newObj);
  console.log(arr);
}

function removeAdmin() {
  //Write your code here, just console.log
  arr = arr.filter((element) => {
    return element.profession !== "admin";
  });
  console.log(arr);
}

function concatenateArray() {
  //Write your code here, just console.log
  const newArr = [
    { id: 5, name: "Hrutik", age: "24", profession: "AI Engineer" },
    { id: 6, name: "Vicky", age: "21", profession: "Doctor" },
    { id: 7, name: "Tejas", age: "23", profession: "Mobile Developer" }
  ];

  const finalArray = arr.concat(newArr);
  console.log(finalArray);
  return finalArray;
}

PrintDeveloperbyMap();
console.log("---------------------------");
PrintDeveloperbyForEach();
console.log("---------------------------");
addData();
console.log("---------------------------");
removeAdmin();
console.log("---------------------------");
concatenateArray();
console.log("---------------------------");
