//* Task - 1 Solution:
//  TODO: Declare an array with 5 elements containing fruits. console log the 3rd index element. change the value of the 2nd index element to jambura. console log the final array.

const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
console.log(fruits[3]); // Output: Orange

fruits[2] = "jambura";
console.log(fruits); // Output: [ 'Apple', 'Banana', 'jambura', 'Orange', 'Grapes' ]


/* ------------------------------ Task Divider ------------------------------ */
//* Task - 2 Solution: (Add or remove elements)
//  TODO: Declare an array of 3 tourist destinations. Add a new tourist destination to your tourist array. Add two more to your array. Remove the last tourist destination you have added. display the final array as output

const touristSpots = ["Coxs Bazar", "Sundarbans", "Sylhet"];
touristSpots.push("Srimangal");
touristSpots.push("Rangamati", "Kuakata");
touristSpots.pop();
console.log(touristSpots); //Output: [ 'Coxs Bazar', 'Sundarbans', 'Sylhet', 'Srimangal', 'Rangamati' ]


/* ------------------------------ Task Divider ------------------------------ */
//* Task - 3 Solution: (Checking Array Membership with ‘includes’)
//  TODO: Create an array of books containing different book. Use the includes method to check if the array contains a javascript book. Print a message to the console indicating whether the element is present in the array or not.

const books = ["Math", "Physics", "Chemistry", "Biology", "ICT" , "Basic JavaScript"];
const checkBooks = books.includes("Basic JavaScript");
console.log("Is there includes this book:", checkBooks); // Output: Is there includes this book: true


/* ------------------------------ Task Divider ------------------------------ */
//* Task - 4 Solution: (Checking if it's an Array)
//  TODO: Create different variables, each containing either an array or a non-array value. Now use isArray to check if each variable is an array. Print a message to the console indicating whether each variable is an array or not.

const arr = ["Sabbir", "Hossain"];
const text = "this is a short text";
console.log(Array.isArray(arr)); // Output: true;
console.log(Array.isArray(text)); // Output: false;


/* ------------------------------ Task Divider ------------------------------ */
//* Task - 4 Solution: (Combining Arrays)
//  TODO: Create two arrays of your choice. Use the concat method to combine the two arrays into a new array. Print both the original arrays and the combined array using console.log().

const arr1 = ["I", "am", "React", "Developer"];
const arr2 = ["also", "Profational", "Developer"];

const combine = arr1.concat(arr2);

console.log(arr1); // Output: ["I", "am", "React", "Developer"]
console.log(arr2); // Output: ["also", "Profational", "Developer"]
console.log(combine); // Output: ["I", "am", "React", "Developer", "also", "Profational", "Developer"]
