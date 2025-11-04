// Promise in JavaScript is used to handle asynchronous operations. It represents a value that may be available now, in the future, or never. A Promise can be in one of three states: pending, fulfilled, or rejected.
// Promise Example
const fetchData = new Promise((resolve, reject) => {
  let success = true;

  setTimeout(() => {
    if (success) {
      resolve("Data fetched successfully");
    } else {
      reject(users);
    }
  }, 2000);
});

fetchData.then(result => console.log(result)).catch(error => console.log(error));


// Async / Await Syntax
// Cleaner way to handle Promises using async and await
async function getData() {
  try {
    const data = await fetchData; // waits for the Promise to resolve
    console.log("Response:", data);
  } catch (error) {
    console.log("Error:", error);
  }
}

getData();

// Real Example (API Fetch)
const  getUsers = async() => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    console.log("Response Status:", response.status);
    const users = await response.json();
    console.log("Users:", users);
  } catch (err) {
    console.log("Error fetching users:", err);
  }
}
getUsers();

// Functions(Closures)
// A closure allows a function to remember and access variables from its outer scope even after that scope has finished executing.
// For example:
function outer() {
  let count = 0; // outer variable

  function inner() {
    count++;
    console.log("Count is:", count);
  }

  return inner; // returns inner function
}

const counter = outer(); // closure created
counter(); // Count is: 1
counter(); // Count is: 2
counter(); // Count is: 3

// In the codesy inner function "remembers" the count variable even after outer() has finished running.

// Example 2:
function createBankAccount() {
  let balance = 0;

  return {
    deposit(amount) {
      balance += amount;
      console.log(`Deposited: ${amount}, New Balance: ${balance}`);
    },
    withdraw(amount) {
      if (amount > balance) {
        console.log("Insufficient funds!");
      } else {
        balance -= amount;
        console.log(`Withdrawn: ${amount}, New Balance: ${balance}`);
      }
    },
    checkBalance() {
      console.log(`Current Balance: ${balance}`);
    }
  };
}

const account = createBankAccount();
account.deposit(1000);
account.withdraw(200); 
account.checkBalance();

  
  

// console.log('DEBUG =>')

// function calculate() {
//     let a = 5
//     let b = 2
//     let c = 2
//     let result = a * b / c
//     // alert(result);
//     return console.log(result)
// };

// calculate()

// const calculateOptimised = (a, b, c) => a * b / c;

// const result = calculateOptimised(5, 2, 2);
// console.log("calculateOptimised", result)

// DATA TYPES IN JAVASCRIPT
// 1. String
let name = 'Ozioma Dozie'

// 2. Boolean
const isDeveloper = true; 
let age = 19 // Number

let food = undefined; //3. undefined
let username;
// console.log(food)
// username = ozed07;

const person = null;

// DATA STRUCTURE
// 1. Array
// Exp:
const food_categories = ["Rice", "Supergheti", "Hot Noodles", "Beans", 10, 7, true, false];
// console.log(food_categories[3])


// 2. Object
const userDB = [
    {
    id: 1,
    name: "Ozioma Alor",
    age: 20,
    dob: "15/04/1995",
    color: "fair",
    height: "6ft"
  },
    {
    id: 2,
    name: "Chinedu Alor",
    age: 11,
    dob: "10/34/2014",
    color: "dark",
    height: "3ft"
  },
  {
    id: 3,
    name: "Jeremiah Eze",
    age: 15,
    dob: "5/06/2013",
    color: "Dark",
    height: "4ft"
  },
  {
    id: 4,
    name: "Somtochukwu Agu ",
    age: 40,
    dob: "15/04/1978",
    color: "fair",
    height: "6ft"
  },
  {
    id: 1,
    name: "Chidinma Agu",
    age: 9,
    dob: "15/06/2017",
    color: "fair",
    height: "4ft"
  }
]; 

//EXP. Objects
const userData = {
    id: 1,
    name: "Chidinma Agu",
    age: 9,
    dob: "15/06/2017",
    color: "fair",
    height: "4ft"
  }

// console.log(userData.dob)

// ARRAY H/W
let studentsScores = [45, 67, 89, 34, 90, 76, 58];
// console.log(studentsScores[0])
// console.log(studentsScores[studentsScores.length -2])


// NEW SCORE ADDITION
studentsScores.push(81);
// console.log(studentsScores);

// LOWEST SCORE REMOVAL
let min = Math.min(...studentsScores);
let index = (3);
studentsScores.splice(index, 3)
// console.log(studentsScores);
// console.log(Number(min));
 
// AVARAGE
// console.log(studentsScores)
let total = studentsScores.reduce((sum, score) => sum + score, 0)
let average = total / studentsScores.length; 
// console.log(average);

//  console.log(studentsScores);

let gradeRemark = studentsScores.map(score => score >= 50 ? "Pass" : "Fail");
// console.log(gradeRemark);


// FINAL STUDS SCORES
// console.log(studentsScores);
// console.log(gradeRemark)


// OBJECT ASSIGNMENT
// let studentsProfile =  
// {
//     id: 1,
//     name: "Taylor Eze",
//     class: "SS3",
//     scores: {Maths: 85, Commerce: 81, English: 44},
//     result: [],
//     subjects: ["English", "Maths", "Commerce"],
//     age: "25",
//     dept: "Commercial",
      
// }
// console.log(studentsProfile);

//  ASSIGNMENT 1
// QUESTION
// 1 optimize the studentProfile data to an Array of Object with 5 students and add a new property to it called result to store the property that holds the computed scores and grades of each student.

  let studentsProfile =  [
  {
      id: 1,
      name: "Taylor Eze",
      class: "SS3",
      scores: {Maths: 85, Commerce: 81, English: 44},
      result: [],
      subjects: ["English", "Maths", "Commerce"],
      age: "25",
      dept: "Commercial",
        
  },
  {
      id: 2,
      name: "Jane Okoye",
      class: "JSS1",
      scores: {Maths: 76, Literature: 81, English: 44},
      result: [],
      subjects: ["English", "Maths", "Literature"],
      age: "19",
      dept: "Arts",
  },
  {
    id: 3,
      name: "Chisom Iloh",
      class: "JSS1",
      scores: {Maths: 97, Literature: 65, English: 44},
      result: [],
      subjects: ["English", "Maths", "Physics"],
      age: "19",
      dept: "arts",
  },
  {
    id: 4,
      name: "Lola Obi",
      class: "ss3",
      scores: {Maths: 65, Chemistry: 71, English: 34},
      result: [],
      subjects: ["English", "Maths", "Physics"],
      age: "16",
      dept: "science",
  },
  {
    id: 5,
      name: "Tobi",
      class: "JS2",
      scores: {Maths: 85, Literature: 81, English: 44},
      result: [],
      subjects: ["English", "Maths", "Literature"],
      age: "15",
      dept: "Commercial",
  },
  {
      id: 6,
      name: "John Chima",
      class: "SS1",
      scores: {Maths: 17, Government: 57, English: 94},
      result: [],
      subjects: ["English", "Maths", "Government"],
      age: "17",
      dept: "Arts",
  }
];

// Loop through each student to calculate averages and grades
studentsProfile.forEach(student => {
  // Get all scores
  let allScores = Object.values(student.scores);

  // Calculate average
  let total = allScores.reduce((sum, score) => sum + score, 0);
  let average = total / allScores.length;
  student.average = average.toFixed(2);

  // Determine overall grade
  student.grade = average >= 80 ? "Excellent" : "Good";

  // Create subject-based grade mapping
  let subjects = Object.keys(student.scores);
  let subjectsGrades = subjects.map(subject =>
    student.scores[subject] >= 80 ? "Excellent" : "Good"
  );

  // Map each subject to its grade
  const subjectGradesMap = subjects.reduce((acc, subject, idx) => {
    acc[subject] = subjectsGrades[idx];
    return acc;
  }, {});

  // Save back into student's result
  student.result = subjectGradesMap;
 
});

// console.log("Final Students Profile with Averages and Grades:");
// console.log(studentsProfile);
// console.log("Length:", studentsProfile.length);

// let studentPerformance = [
//  {
//       id: 7,
//     name: 'Hillary Nnamdi',
//     class: 'SS1',
//     scores: { Maths: 66, Government: 44, English: 81 },
//     result: { Maths: 'Good', Government: 'Good', English: 'Excellent' },
//     subjects: [ 'English', 'Maths', 'Government' ],
//     age: '17',
//     grade: 'Good',
//     average: '56.00'
//  },
//  {
//     id: 8,
//     name: 'Ella Abia',
//     class: 'JSS3',
//     scores: { Maths: 65, Chemistry: 71, English: 34 },
//     result: { Maths: 'Good', Chemistry: 'Good', English: 'Good' },
//     subjects: [ 'English', 'Maths', 'Physics' ],
//     age: '16',
//     average: '56.67',
//     grade: 'Good'
//   }
// ];
// Per   studentPerformance.Each(student => {
// {
//   let promotionStatus = Object.values(student.scores);
//   },
 
// )
//   //console.log(studentsProfile);
//   let  studentPromotion = result.map(subject => 
//   student.average >= 55 ? "Promoted" : "Not promoted"
//   );
//  console.log(studentPerformance);
   

// 2 Create a new Array of Object called studentPerformance that is derived from studentsProfile data which now holds the following information about the students: id, name, class, result and finally print the studentPerformance data that would be useful for their promotion to the next class


  
 