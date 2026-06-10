document.addEventListener("DOMContentLoaded", () => {
    console.log("JavaScript Loaded ✅");

    // Hide all sections initially
    document.querySelectorAll(".example-section").forEach(section => {
        section.style.display = "none";
    });

    // Function to toggle visibility of sections
    function toggleSection(sectionId) {
        let section = document.getElementById(sectionId);
        let isVisible = section.style.display === "block";

        // Hide all sections
        document.querySelectorAll(".example-section").forEach(sec => sec.style.display = "none");

        // Show the clicked section only
        section.style.display = isVisible ? "none" : "block";
    }

    // Attach event listener to navigation links
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", function (event) {
            event.preventDefault();
            let match = this.getAttribute("onclick").match(/'([^']+)'/);
            if (match) toggleSection(match[1]);
        });
    });

    // ✅ LOGIN FORM VALIDATION ✅
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            event.preventDefault(); // Prevent form submission

            let email = document.getElementById("email");
            let password = document.getElementById("password");
            let message = document.getElementById("message");

            if (!email || !password || !message) {
                console.error("❌ Form elements not found!");
                return;
            }

            let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            let isValid = true;

            // ✅ Email validation
            if (!email.value.match(emailPattern)) {
                email.classList.add("is-invalid");
                isValid = false;
            } else {
                email.classList.remove("is-invalid");
            }

            // ✅ Password validation (at least 6 characters)
            if (password.value.length < 6) {
                password.classList.add("is-invalid");
                isValid = false;
            } else {
                password.classList.remove("is-invalid");
            }

            if (isValid) {
                message.innerHTML = "✅ Login successful!";
                message.classList.remove("text-danger");
                message.classList.add("text-success");
            } else {
                message.innerHTML = "❌ Please correct the errors.";
                message.classList.remove("text-success");
                message.classList.add("text-danger");
            }
        });

        console.log("✅ Login validation is now active.");
    } else {
        console.error("❌ Login form not found!");
    }
});



document.addEventListener('DOMContentLoaded', () => {
    // Click Event
    document.getElementById('click-event-button').addEventListener('click', () => {
        document.getElementById('click-output').textContent = 'Button clicked!';
    });

    // Double Click Event
    document.getElementById('dblclick-event-button').addEventListener('dblclick', () => {
        document.getElementById('dblclick-output').textContent = 'Button double-clicked!';
    });

    // Mouse Over Event
    document.getElementById('mouseover-event-button').addEventListener('mouseover', () => {
        document.getElementById('mouseover-output').textContent = 'Mouse over event triggered!';
    });

    // Mouse Out Event
    document.getElementById('mouseout-event-button').addEventListener('mouseout', () => {
        document.getElementById('mouseout-output').textContent = 'Mouse out event triggered!';
    });

    // Keyboard Event
    const keyInput = document.querySelector('.key-input');
    const keyOutput = document.querySelector('.key-output');
    keyInput.addEventListener('keydown', (event) => {
        keyOutput.textContent = `Key down: ${event.key}`;
    });

    keyInput.addEventListener('keyup', (event) => {
        keyOutput.textContent = `Key up: ${event.key}`;
    });

    // Form Submit Event
    const formExample = document.querySelector('.form-example');
    const formOutput = document.querySelector('.form-output');
    document.getElementById('form-event-button').addEventListener('click', () => {
        formExample.style.display = 'block';
    });
    formExample.addEventListener('submit', (event) => {
        event.preventDefault();
        const nameInput = formExample.querySelector('[name="name"]');
        formOutput.textContent = `Form submitted with name: ${nameInput.value}`;
    });

    // Event Delegation
    const delegationList = document.querySelector('.delegation-list');
    const delegationOutput = document.querySelector('.delegation-output');
    document.getElementById('delegation-event-button').addEventListener('click', () => {
        delegationList.style.display = 'block';
    });
    delegationList.addEventListener('click', (event) => {
        if (event.target.tagName === 'LI') {
            delegationOutput.textContent = `You clicked on: ${event.target.textContent}`;
        }
    });
});

//========================================================================

//========================================================================






//JS of the project  TO DO LIST
// Enhanced JS for the To-Do List Project with File System Access API*/
const inputBox = document.getElementById("input-box");
const dueDateInput = document.getElementById("due-date");
const priorityInput = document.getElementById("priority");
const listContainer = document.getElementById("list-container");
const saveFileBtn = document.getElementById("save-file-btn");

let taskCount = 0;

// Function to get task details from input fields
function getTaskDetails() {
  return {
    text: inputBox.value.trim(),
    dueDate: dueDateInput.value.trim(),
    priority: priorityInput.value.trim(),
  };
}

// Create task element in HTML
function createTaskElement(taskData, index) {
  const li = document.createElement("li");
  li.classList.add("task-item");

  li.innerHTML = `
    <span class="task-number">${index + 1}. </span>
    <span class="task-text">${taskData.text}</span>
    <div class="task-details">
      <span class="due-date">Due: ${taskData.dueDate}</span>
      <span class="priority">Priority: ${taskData.priority}</span>
    </div>
    <button class="edit-btn btn btn-warning btn-sm">Edit</button>
    <button class="delete-btn btn btn-danger btn-sm">×</button>
  `;
  
  return li;
}

// Add a new task to the list
function addTask() {
  const taskData = getTaskDetails();
  if (!taskData.text || !taskData.dueDate || !taskData.priority) {
    alert("Please fill out all fields (task, due date, and priority)!");
    return;
  }

  const li = createTaskElement(taskData, taskCount);
  listContainer.appendChild(li);

  taskCount++;
  resetInputs();
  saveData(); // Save data after adding a task
}

// Reset input fields after adding a task
function resetInputs() {
  inputBox.value = "";
  dueDateInput.value = "";
  priorityInput.value = "";
}

// Edit task functionality
function editTask(taskItem) {
  const taskTextEl = taskItem.querySelector(".task-text");
  const dueDateEl = taskItem.querySelector(".due-date");
  const priorityEl = taskItem.querySelector(".priority");

  const newText = prompt("Edit task:", taskTextEl.textContent) || taskTextEl.textContent;
  const newDueDate = prompt("Edit due date (YYYY-MM-DD):", dueDateEl.textContent.split(": ")[1]) || dueDateEl.textContent.split(": ")[1];
  const newPriority = prompt("Edit priority (Low, Medium, High):", priorityEl.textContent.split(": ")[1]) || priorityEl.textContent.split(": ")[1];

  taskTextEl.textContent = newText;
  dueDateEl.textContent = `Due: ${newDueDate}`;
  priorityEl.textContent = `Priority: ${newPriority}`;

  saveData(); // Save updated task data
}

// Event listener for edit and delete actions
listContainer.addEventListener("click", (e) => {
  const taskItem = e.target.closest("li");

  if (e.target.classList.contains("edit-btn")) {
    editTask(taskItem);
  } else if (e.target.classList.contains("delete-btn")) {
    taskItem.remove();
    taskCount--;
    updateTaskNumbers(); // Update task numbers after deletion
    saveData(); // Save data after deletion
  }
});

// Update task numbers after editing or deleting tasks
function updateTaskNumbers() {
  listContainer.querySelectorAll(".task-item").forEach((item, index) => {
    item.querySelector(".task-number").textContent = `${index + 1}. `;
  });
}

// Save tasks to localStorage
function saveData() {
  const taskHtml = listContainer.innerHTML; // Save the task list HTML directly
  localStorage.setItem("tasks", taskHtml); // Save HTML as a string
  console.log("Tasks saved to localStorage:", taskHtml); // Debug log
}

// Show tasks from localStorage when page is loaded
function showTask() {
  const savedTasks = localStorage.getItem("tasks");

  if (savedTasks) {
    // Clear old data if it’s in the old JSON format
    if (savedTasks.startsWith('[{')) {
      localStorage.removeItem("tasks");
    } else {
      listContainer.innerHTML = savedTasks;
      taskCount = listContainer.querySelectorAll(".task-item").length;
      updateTaskNumbers(); // Update task numbers after loading tasks
    }
  }

  console.log("Loaded tasks from localStorage:", savedTasks); // Debug log
}

// Load tasks when the page loads
window.onload = showTask;

// Save tasks to a file
async function saveToFile() {
  const tasks = Array.from(listContainer.querySelectorAll(".task-item")).map(taskItem => ({
    taskText: taskItem.querySelector(".task-text").textContent,
    dueDate: taskItem.querySelector(".due-date").textContent.split(": ")[1],
    priority: taskItem.querySelector(".priority").textContent.split(": ")[1],
  }));

  try {
    const handle = await window.showSaveFilePicker({
      suggestedName: "tasks.html", // Save as HTML
      types: [{ description: "HTML Files", accept: { "text/html": [".html"] } }],
    });

    const writableStream = await handle.createWritable();
    await writableStream.write("<ul>" + listContainer.innerHTML + "</ul>"); // Save the HTML of the list
    await writableStream.close();

    alert("File saved successfully!");
  } catch (err) {
    console.error("Error saving file:", err);
  }
}

saveFileBtn.addEventListener("click", saveToFile);

//==========================*/

//===================================================================

//===================================================================

//here JS of the chapters.
function toggleChapter(chapterId) {
    // Qari dhammaan chapters-ka
    const chapters = document.querySelectorAll('[id^="chapter"]');
    chapters.forEach((chapter) => {
        chapter.style.display = 'none';
    });

    // Muujinta qeybta gujisay
    const selectedChapter = document.getElementById(chapterId);
    if (selectedChapter) {
        selectedChapter.style.display = 'block';
    }
}

// Chapter 1
function helloworld() {
    document.getElementById("output").innerHTML = "Hello World!";
}
//chapter2
function operator(){
    let isEqual = 2 === 3; 
//console.log(isEqual) 
document.getElementById("chapter2").innerHTML =(isEqual)
}
function Operators(){
    let result = 5 + 3;  
    document.getElementById("output27").innerHTML = result
//console.log(result) // result is 8
}
function Assignment(){
    let age = 20;
let message = age > 18 ? "Adult" : "Junior";
document.getElementById("output28").innerHTML =age
///Console.log(message)  // Adult

}
function operatorExample() {
    let age = 25;
    let message = "I am " + age + " years old."; // Implicit conversion of age to a string
    document.getElementById("output50").innerHTML = message;
}

function stringMultiplication() {
    let numStr = "42";  // String
    let result = numStr * 2;  // Implicit conversion of string to number

    document.getElementById("output52").innerHTML = "Result of multiplying string '42' by 2: " + result;
}
function postDecrement() {
    let x = 8;
    let y = x--;  // y will be 8, and x will become 7 after the operation

    document.getElementById("output53").innerHTML = 
        "Value of y after post-decrement: " + y + "<br>" +
        "Value of x after post-decrement: " + x;
}
function preDecrement() {
    let x = 15;
    let y = --x;  // x is decremented first, then assigned to y

    document.getElementById("output54").innerHTML = 
        "Value of y after pre-decrement: " + y + "<br>" +
        "Value of x after pre-decrement: " + x;
}
function additionAssignment() {
    let count = 10;
    count += 5;  // Adds 5 to count, now count is 15

    document.getElementById("output55").innerHTML = 
        "Value of count after addition assignment: " + count;
}
function logicalAnd() {
    let isTrue = true && false;  

    document.getElementById("output56").innerHTML = 
        "Result of true && false: " + isTrue; 
}
function logicalOr() {
    let isTrue = true || false;  
    document.getElementById("output57").innerHTML = 
        "Result of true || false: " + isTrue;  
}
function logicalNot() {
    let isTrue = !true;  
    document.getElementById("output58").innerHTML = 
        "Result of !true: " + isTrue;  // Display the result (false)
}
function showBooleanValues() {
    let isVisible = true;
    let isLoggedIn = false;

    document.getElementById("output05").innerHTML =
        "isVisible: " + isVisible + "<br>isLoggedIn: " + isLoggedIn;
}
function showUndefinedVar() {
    let undefinedVar;
    document.getElementById("output06").innerHTML = "undefinedVar: " + undefinedVar;
}



//=====================================================================
//======================================================================
//chapter 3

// If Statement Function
function ifstatement() {
    const output = document.getElementById("output3"); // Shayga leh ID 'output3'
    const ageInput = prompt("Enter your age:");

    // Hubi haddii xogta la geliyay aysan ahayn nambar ama ay bannaan tahay
    if (ageInput===''){
        alert("its must to enter your age")
    }
    if (isNaN(ageInput) || ageInput.trim() === "") {
        output.innerHTML = "Sorry, only enter numbers.";
    
    } 
     
    else {
        const age = parseFloat(ageInput); // Badal xogta si nambar ah
        const message = age >= 18 ? "You are an adult." : "You are a minor.";
        output3.innerHTML = message;
    }
}
function forloop(){
  
    for (let i = 1; i <= 7; i++) {
        document.getElementById("output4").innerHTML += i + "<br>";
    }
    
    }
//example 3 in chapter 3
function whileloop(){
    let i = 1; 

    while (i <= 7) { 
        document.getElementById("output5").innerHTML += i + "<br>"; // Append the number and line break
        i++; 
    }
}

//example 4 in chapter 3
function variableswaping(){
let a = 5;
let b = 10
let temp = a;
a = b;
b=temp;
document.getElementById("output20").innerHTML="after swaping : a = " + a + " ,b =" + b;

}
//example four in chapter 3
function SWitch(){
    let dayNumber = prompt("Enter a number between 1 and 7:");

    let dayName = "";

    // Switch statement to map numbers to days of the week
    switch (parseInt(dayNumber)) {
      case 1:
        dayName = "Sunday";
        break;
      case 2:
        dayName = "Monday";
        break;
      case 3:
        dayName = "Tuesday";
        break;
      case 4:
        dayName = "Wednesday";
        break;
      case 5:
        dayName = "Thursday";
        break;
      case 6:
        dayName = "Friday";
        break;
      case 7:
        dayName = "Saturday";
        break;
      default:
        dayName = "Please enter a number between 1 and 7.";
    }

    // Display the result in the <h2> element with the id "message"
    document.getElementById("output31").innerHTML = dayName
    //textContent = ` ${dayName}`;
}
// Example 7 in Chapter 3 - For loop with break statement
function breakForLoop() {
    let outputText = '';

    // For loop that breaks when i equals 3
    for (let i = 0; i < 5; i++) {
        if (i === 3) {
            break; // Exit the loop when i equals 3
        }
        outputText += i + "<br>"; // Add the value of i to outputText
    }

    // Display the result in the <p> element with the id "output7"
    document.getElementById("output42").innerHTML = outputText;
}

// Example 8 in Chapter 3 - For loop with continue statement
function continueForLoop() {
    let outputText = '';

    // For loop that continues to the next iteration when i equals 2
    for (let i = 0; i < 5; i++) {
        if (i === 2) {
            continue; // Skip this iteration when i equals 2
        }
        outputText += i + "<br>"; // Add the value of i to outputText
    }

    // Display the result in the <p> element with the id "output8"
    document.getElementById("output43").innerHTML = outputText;
}
// Nested Loops Example
function nestedLoops() {
    let outputText = '';
    
    // Outer loop
    for (let i = 0; i < 3; i++) {
        // Inner loop
        for (let j = 0; j < 3; j++) {
            outputText += `(${i}, ${j})<br>`; // Display the current combination of i and j
        }
    }

    document.getElementById("output44").innerHTML = outputText;
}
// Multiplication Table Example
function multiplicationTable() {
    const size = 2; // Define the size of the multiplication table
    let outputText = ''; // Variable to store the output

    // Outer loop for rows
    for (let i = 1; i <= size; i++) {
        // Inner loop for columns
        for (let j = 1; j <= size; j++) {
            // Calculate and display the product
            const product = i * j;
            outputText += `${i} * ${j} = ${product}<br>`; // Add to the output
        }
    }

    // Display the result in the <p> element with the id "output11"
    document.getElementById("output45").innerHTML = outputText;
}
// Do-While Loop Example
function doWhileExample() {
    let i = 1;
    let outputText = '';

    // Do-While loop
    do {
        outputText += i + "<br>"; // Log the value of i
        i++;
    } while (i <= 5);

    // Display the result in the <p> element with the id "output12"
    document.getElementById("output46").innerHTML = outputText;
}
//example 12 in chapter 3
// Grade Evaluation Example using if-else with user input
function gradeEvaluation() {
    let gradeInput = prompt("Please enter your grade:");

    // Check if the input is not a number or is an empty string
    if (isNaN(gradeInput) || gradeInput.trim() === "") {
        alert("Please enter a valid number.");
        return; // Exit the function if the input is not a valid number
    }

    // Convert the input to a number
    let grade = parseFloat(gradeInput);

    // Check if the grade is above 100
    if (grade > 100) {
        alert("The grade cannot be greater than 100.");
        return; // Exit the function if the grade is greater than 100
    }

    // Check if the grade is below 0
    if (grade < 0) {
        alert("The grade cannot be negative.");
        return; // Exit the function if the grade is below 0
    }

    // If-else if-else statement for grade evaluation
    let result = "";
    if (grade >= 90) {
        result = "A";
    } else if (grade >= 80) {
        result = "B";
    } else {
        result = "C";
    }

    // Display the grade result in the <p> element with the id "output13"
    document.getElementById("output47").innerHTML = `Your grade is: ${result}`;
}
function ageCheck() {
    let ageInput = prompt("Please enter your age:");
    if (ageInput >= 18) {
        document.getElementById("output48").innerHTML = "You are an adult.";
    }
}
function displayAgeMessage() {
    const age = 30;
    const message = `My age is ${age} years. 
I live in Mogadishu.`;
    document.getElementById("output49").innerHTML = message;
}
function swapValues() {
    let a = 5; 
    let b = 10; 
    
    // Swapping values using a temporary variable
    let temp = a; 
    a = b; 
    b = temp; 
    
    // Display the result in the <p> element with the id "outputSwap"
    document.getElementById("outputSwap").innerHTML = "After swapping: a = " + a + ", b = " + b;
}
function swapValues() {
    let a = 5;
    let b = 10;

    a = a + b; // a becomes 15
    b = a - b; // b becomes 5
    a = a - b; // a becomes 10

    document.getElementById("output04").innerHTML =
        "After swapping: a = " + a + ", b = " + b;
}







//=============================================================
//=============================================================

//chapter four
//example one in ch4
function functionhello() {
  document.getElementById("chapter4").innerHTML = "this function dislpsy: hello world";
}
function add(a, b) {
    // Perform the addition
    return a + b;
}
//example2 in ch4

function returnfunction() {
   
    const result = add(5, 6);

   
    document.getElementById("output6").innerHTML = result;
}

//example three in chapter 4
function globalVariable() {
    if (true) {
        var blockVariable = "I'm in function scope";
        document.getElementById("output7").innerHTML= blockVariable
        //console.log(blockVariable);
    }
}
//example four in chapter 4
function sayHello(){
    var localVariable="I am local variable"
    document.getElementById("output18").innerHTML = localVariable
}

//example five in chapter 4
function arrow(){
    const greating= () => "my name is mohamed";
    document.getElementById("output19").innerHTML = greating();
}

function doSomething(callback) {
    console.log("Doing something...");
    callback(); // Execute the callback function
}

function onComplete() {
   // console.log("Operation complete!");
   document.getElementById("output25").innerHTML = "operation complete"
}
function additionFunction() {
    function add(a, b) {
        return a + b;  // Adds two numbers
    }

    const result = add(3, 5);  // Calls the add function with 3 and 5

    document.getElementById("output61").innerHTML = "Result of adding 3 and 5: " + result;
}
function blockScopeExample() {
    if (true) {
        let blockVariable = "I'm in block scope";  // Variable is scoped to this block
        //console.log(blockVariable);  // Accessible within the block, logs the message
        document.getElementById("output62").innerHTML = blockVariable;
    }

    
   // document.getElementById("output62").innerHTML = blockVariable;
}
// Function to add two numbers with var
function additionWithVar() {
    // Get user input for both numbers
    const inputA = prompt("Enter the first number:");  // Prompt user for first number
    const inputB = prompt("Enter the second number:");  // Prompt user for second number

    // Validate if inputs are valid numbers
    if (isNaN(inputA) || isNaN(inputB) || inputA === "" || inputB === "") {
        document.getElementById("output63").innerHTML = "Please enter valid numbers in both fields.";
    } else {
        // Function to add numbers using var
        function add(a, b) {
            var result = a + b;  // Uses var to declare the result, which is function-scoped
            return result;
        }

        const result = add(Number(inputA), Number(inputB));  // Calls add with user input
        document.getElementById("output63").innerHTML = "Result of adding " + inputA + " and " + inputB + " is: " + result;
    }
}

// Function to double a number
function mainFunction() {
    // Get user input for the number to double
    const inputDouble = prompt("Enter a number to double:");

    // Validate if input is a valid number
    if (isNaN(inputDouble) || inputDouble === "") {
        document.getElementById("output65").innerHTML = "Please enter a valid number to double.";
    } else {
        // Function to double the number
        const doubleNumber = (number) => {
            return number * 2;  // Doubles the number
        }

        const result = doubleNumber(Number(inputDouble));  // Call the doubleNumber function with user input
        document.getElementById("output65").innerHTML = "Result of doubling " + inputDouble + " is: " + result;
    }
}


// Main function that accepts user input, validates it, and calls the add function
function AdditIOn() {
    // Simulate user input (replace these with real input methods)
    const inputA = prompt("Enter first number:");  // Prompt user for first number
    const inputB = prompt("Enter second number:");  // Prompt user for second number

    // Function to add two numbers
    const add = (a, b) => a + b;

    // Validate if inputs are valid numbers
    if (isNaN(inputA) || isNaN(inputB)) {
        alert("Please enter valid numbers.");
    } else {
        // Convert inputs to numbers and call the add function
        const result = add(Number(inputA), Number(inputB));
        console.log(`Result of adding ${inputA} and ${inputB} is: ${result}`);
    }
}

function executeAfterDelay() {
    setTimeout(() => { 
        document.getElementById("output67").innerHTML = "This is an arrow function callback executed after 2 seconds."; 
    }, 2000);
}









//=============================================================
//=============================================================
    


//here begans chapter 5
//example one in chapter 5

//example one in chapter 5
function arrayLiteral(){
    let names=["mohamed","ali","muuse"];
    document.getElementById("output10").innerHTML=names;
};
//example two in chapter 5
function emptyArray(){
    let MyArray=[]
    MyArray[0]=prompt("enter yours");
    MyArray[1]=prompt("enter your");
    document.getElementById("output11").innerHTML = MyArray;
};
//example three in chapter 5
function arrayFrom(){
    let arayFROM=Array.from("hello")
    document.getElementById("output12").innerHTML = arayFROM;

};
//example four in chapter 5
function arrayOf(){
    const myaRay=Array.of (prompt("enter example of ARrayof"));
    document.getElementById("output13").innerHTML = myaRay;
}
//Modifying Arrays

//example five in chapter 5
function pUsh(){
    const fruits=["apple","mongo","water milon"];
    fruits.push("banana")
    document.getElementById("output14").innerHTML = fruits;
}
//example six in chapter 5
function uSHift(){
    const fruits=["apple","mongo","water milon"];
    fruits.unshift("banana")
    document.getElementById("output15").innerHTML = fruits;
}
//example seven in chapter 5
function upadating(){
    const fruits=["apple","mongo","water milon"];
    fruits[1]="banana"
    document.getElementById("output16").innerHTML = fruits;
}
//loops in arrays
function loops(){
    const fruits=["apple","mongo","water milon"];
    for(let i = 0; i < fruits.length; i++){
        document.getElementById("output17").innerHTML = fruits[i]
    }
}

//exampple nine in chapter 5
function Object() {
    const person = { 
        name: 'Mohamed', 
        live: 'mogadisho', 
        distric: 'warta nabada' 
    };

    let result = '';  // Initialize an empty string to accumulate the output

    for (let index in person) { 
        result += (index + ": " + person[index] + "<br>");  // Append each property to the result string with a line break
    }

    document.getElementById("output30").innerHTML = result;
}

// //Example nine in chapter 5
function tiro() {
    const matrix = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],
    ];

    let output = ""; // Variable to store all matrix elements

    for (let row = 0; row < matrix.length; row++) {
        for (let col = 0; col < matrix[row].length; col++) {
            output += matrix[row][col] + " "; // Append elements with a space
        }
        output += "<br>"; // Add a line break after each row
    }

    document.getElementById("output33").innerHTML = output;
}

//Example ten in chapter 5
function usE(){
    class Person {
        constructor(firstName, lastName, age) {
            this.firstName = firstName;
            this.lastName = lastName;
            this.age = age;
        }
    }
    
    const person = new Person("Mohamed", "Ali", 30);
    console.log(person)
    
    
}
//Example eleven in chapter 5
function json1(){
    const person = { name: "Mohamed Ali", age: 30 };
    const jsonString = JSON.stringify(person);
    document.getElementById("mool").innerHTML = jsonString
    //console.log(jsonString); // '{"name": "Mohamed Ali", "age": 30}'
    }
    function arrayConstructor() {
        // Create an array using the Array constructor
        const names = new Array("Ahmed", "Mohamed", "Ali");
    
        // Display the array elements inside the <div> with id="output16"
        document.getElementById("output68").innerHTML = 
        names
    }
    function newArrayConstructor() {
        // Create an array with a length of 3 (empty slots)
        const newArray = new Array(3);
    
        // Display the array inside the <div> with id="output18"
        document.getElementById("output69").innerHTML = "New Array with length 3: [" + newArray.join(", ") + "]";
    }
    function spreadOperatorArray() {
        // Create a source array
        const sourceArray = [1, 2, 3];
    
        // Create a new array using the spread operator
        const newArray = [...sourceArray];
    
        document.getElementById("output70").innerHTML = "New Array: " + newArray;
    }
    function popArrayElement() {
        // Create an array of fruits
        const fruits = ["apple", "banana", "cherry"];

       
        fruits.pop();
    
        document.getElementById("output71").innerHTML = "Updated Array: " + fruits;
    }
    function shiftArrayElement() {
        // Create an array of fruits
        const fruits = ["apple", "banana", "mango"];
    
       
        fruits.shift();
    
        document.getElementById("output72").innerHTML = "Updated Array: " + fruits;
    }
    function spliceArrayElements() {
        // Create an array of fruits
        const fruits = ["apple", "banana", "mango", "tomato"];
    
        fruits.splice(1, 2);
    
        document.getElementById("output73").innerHTML = "Updated Array: " + fruits;
    }
    function forEachArrayElement() {
        // Create an array of fruits
        const fruits = ["apple", "banana", "mango"];
    
       
        let output = "";
    
       
        fruits.forEach(function(fruit) {
            output += fruit + "<br>"; 
        });
    
        document.getElementById("output74").innerHTML = output;
    }
    function mapArrayElements() {
        // Create an array of numbers
        const numbers = [1, 2, 3];
    
       
        const squaredNumbers = numbers.map((num) => num * num);
    
        
        document.getElementById("output75").innerHTML =  squaredNumbers;
    }
    function filterEvenNumbers() {
        // Create an array of numbers
        const numbers = [1, 2, 3, 4, 5];
    
      
        const evenNumbers = numbers.filter(num => num % 2 === 0);
    
       
        document.getElementById("output76").innerHTML = "Even Numbers: " + evenNumbers;
    }
    function reduceArraySum() {
        // Create an array of numbers
        const numbers = [1, 2, 3, 4];
    
        const sum = numbers.reduce((acc, num) => acc + num, 0);

        document.getElementById("output77").innerHTML = "Sum of Numbers: " + sum;
    }
    function checkForNegative() {
        // Create an array of numbers
        const numbers = [1, 2, 3, 4];
    
        // Use some() to check if any number is negative
        const hasNegative = numbers.some(num => num < 0);
    
        document.getElementById("output78").innerHTML =  hasNegative;
    }
    function checkAllPositive() {
        // Create an array of numbers
        const numbers = [1, 2, 3, 4];
        const allPositive = numbers.every(num => num > 0);
        document.getElementById("output79").innerHTML = "All Positive: " + allPositive;
    }
    function loopThroughMatrix() {
        // Define a matrix (2D array)
        const matrix = [
            [1, 2, 3],
            [4, 5, 6],
            [7, 8, 9]
        ];
    
        // Initialize an empty string to store the output
        let output = "";
        for (let row = 0; row < matrix.length; row++) {
           
            for (let col = 0; col < matrix[row].length; col++) {
                
                output += matrix[row][col] + " ";
            }
           
            output += "<br>";
        }
        document.getElementById("output80").innerHTML = output;
    }
    function displayPersonInfo() {
        // Create an object representing a person
        const person = { 
            firstName: "Mohamed", 
            lastName: "Ali", 
            age: 30
        };
    
        // Initialize a string to store the output
        let output = `First Name: ${person.firstName}<br>`;
        output += `Last Name: ${person.lastName}<br>`;
        output += `Age: ${person.age}<br>`;
    
        document.getElementById("output81").innerHTML = output;
    }

    function mainFunction() {
        // Define the Person class
        class Person {
            constructor(firstName, lastName, age) {
                this.firstName = firstName;
                this.lastName = lastName;
                this.age = age;
            }
        }
    
        // Create an instance of the Person class
        const person = new Person("Mohamed", "Ali", 30);
    
        let output = `First Name: ${person.firstName}<br>`;
        output += `Last Name: ${person.lastName}<br>`;
        output += `Age: ${person.age}<br>`;
    
        document.getElementById("output82").innerHTML = output;
    }
    function displayJsonInfo() {
        // Define the JSON object
        const person = {
            "name": "Mohamed",
            "age": 30,
            "city": "Mogadishu"
        };
    
        // Initialize a string to store the output
        let output = `Name: ${person.name}<br>`;
        output += `Age: ${person.age}<br>`;
        output += `City: ${person.city}<br>`;
        document.getElementById("output83").innerHTML = output;
    }
    function displayJsonInfo() {
        // Define the JSON object with person and hobbies
        const data = {
            "person": {
                "name": "Mohamed Ali",
                "age": 30
            },
            "hobbies": ["reciting quran", "praying", "reading", "swimming"]
        };
    
        
        let output = `Name: ${data.person.name}<br>`;
        output += `Age: ${data.person.age}<br>`;
        
        
        output += "Hobbies: <br>";
        data.hobbies.forEach(hobby => {
            output += `- ${hobby}<br>`;
        });
    
       
        document.getElementById("output84").innerHTML = output;
    }
    //displayJsonString
    function displayJsonString() {
        // Define the person object
        const person = { name: "Mohamed Ali", age: 30 };
    
        // Convert the object into a JSON string
        const jsonString = JSON.stringify(person);
    
    
        document.getElementById("output85").innerHTML = jsonString;
    }
    //accessFruits
    function accessFruits() {
        const fruits = ["apple", "banana", "cherry"];
        
        // Access the first element (index 0)
        const firstFruit = fruits[0]; // 'apple'
        
        // Access the second element (index 1)
        const secondFruit = fruits[1]; // 'banana'
        
        // Access the third element (index 2)
        const thirdFruit = fruits[2]; // 'cherry'
        
        // Display the results in the <p> element with the id "outputFruits"
        document.getElementById("outputFruits").innerHTML = 
            "First Fruit: " + firstFruit + "<br>" +
            "Second Fruit: " + secondFruit + "<br>" +
            "Third Fruit: " + thirdFruit;
    }
    
          
       
//===================================================================
//===================================================================
//===================================================================
//chapter 6 
//Example one in chapter 6
function updateContent() {
    function content() {
      const contentElement = document.getElementById("output22");
      if (contentElement) {
        contentElement.innerHTML = "Updated Content";
        contentElement.style.background = "yellow";
        contentElement.style.color = "white";
      } else {
        console.error("Element with ID 'content' not found.");
      }
    }
  
    content();
  
    const outputElement = document.getElementById('domcumentOutput');
    if (outputElement) {
      outputElement.innerHTML = '';
    } else {
      console.error("Element with ID 'domcumentOutput' not found.");
    }
  }

  //Example two in chapter 6
 
function CreateElement() {
    let createdElement = document.createElement("p");
    createdElement.innerText = "This is a created element";
    document.getElementById('output23').appendChild(createdElement);
    
  }
//Example three in chapter 6
//example 4
function removeElements() {
    let element = document.getElementById("paragraph");
    let span = document.getElementById("span");
  
    if (element) {
      element.remove(); // Removes the element with ID 'paragraph'
    }
    if (span) {
      span.remove(); // Removes the element with ID 'span'
    }}

    
    function modifyElements() {
        // Modifying box elements
        let boxElements = document.getElementsByClassName("box");
        for (let i = 0; i < boxElements.length; i++) {
            boxElements[i].style.border = "3px dashed black";
        }
      
        // Modifying paragraph elements
        let paragraphElements = document.getElementsByTagName("p");
        for (let i = 0; i < paragraphElements.length; i++) {
            paragraphElements[i].style.fontStyle = "italic";
            paragraphElements[i].style.margin = "10px";
        }
      
        document.getElementById("output86").innerHTML = "The styles for box and paragraph elements have been updated!";
      }

      function removeUnderline() {
        let element = document.getElementById("myLink");
        element.style.textDecoration = "none";
        document.getElementById("output87").innerHTML = "Underline removed from the link!";
    }
      function updateParagraphText() {
    let paragraph = document.getElementById("paragraph");
    paragraph.innerText = "Setting p tag text using innerText property";
    paragraph.textContent = "Setting p tag text using textContent property";

    document.getElementById("output88").innerHTML = "Paragraph text updated!";
}
function createNewElement() {
    let createdElement = document.createElement("p");
    createdElement.innerText = "This is a created element";
    document.body.appendChild(createdElement);
    document.getElementById("output89").innerHTML = "New paragraph element added to the document!";
}
function replaceElement() {
    let oldElement = document.getElementById("paragraph");

    if (oldElement) {
        let newElement = document.createElement("p");
        newElement.innerText = "New paragraph element";
        
        // Ensure we replace inside the same parent
        oldElement.parentNode.replaceChild(newElement, oldElement);
        
        document.getElementById("output90").innerHTML = "Paragraph element replaced successfully!";
    } else {
        document.getElementById("output90").innerHTML = "Error: Element not found!";
    }
}
// Example for modifying an element in an array
function modifyArray() {
    const fruits = ["apple", "banana", "cherry"];
    fruits[1] = "mango";  // Changing the second element (index 1) to "mango"
    document.getElementById("output100").innerHTML = fruits;  // Display the updated array
}
function modifyPerson() {
    const person = { 
        name: 'Mohamed', 
        live: 'Mogadisho', 
        district: 'Warta Nabada',
        email: 'mohamed.ali@email.com', // Adding email property
        age: 31 // Modifying the age property
    };

    // Modifying existing properties
    person.email = "mohamed.ali@email.com";
    person.age = 31;

    document.getElementById("output00").innerHTML = 
        `Name: ${person.name}<br>
        Email: ${person.email}<br>
        Age: ${person.age}<br>
        Live: ${person.live}<br>
        District: ${person.district}`; // Display the updated object
}
// Function to modify the person object and display the results
function modfyPerson() {
    const person = {
        name: "Mohamed",
        age: 30,
        city: "Mogadishu"
    };

    person.email = "mohamed.ali@email.com";
    person.age = 31; // Modifying the existing age property

    let result = "";  

    for (const key in person) {
        result += key + ": " + person[key] + "<br>";
    }


    document.getElementById("output01").innerHTML = result;
}
// Function to display the person information
function displayPerson() {
    const person = {
        name: 'Amina',
        educ_level: 'Bachelor',
        gra_status: 'Active'
    };

    let result = "";  

   
    for (let index in person) {
        result += `${index}: ${person[index]}<br>`;  
    }

    // Displaying the result in the div with id "output67"
    document.getElementById("output02").innerHTML = result;
}
// Function to parse a JSON string and display the name
function parseJSON() {
    const jsonString = '{"name": "Mohamed Ali", "age": 30}';
    const jsonObject = JSON.parse(jsonString);  // Parse the JSON string into a JavaScript object

    // Display the value of the 'name' property in the output div
    document.getElementById("output03").innerHTML = "Name: " + jsonObject.name; // "Mohamed Ali"
}






//======================================================================================
//======================================================================================

document.addEventListener("DOMContentLoaded", () => {
    // Hide all sections initially
    document.querySelectorAll(".example-section").forEach(section => {
        section.style.display = "none";
    });
});

// Function to toggle visibility of sections
function toggleSection(sectionId) {
    let section = document.getElementById(sectionId);
    let isVisible = section.style.display === "block";

    // Hide all sections
    document.querySelectorAll(".example-section").forEach(sec => sec.style.display = "none");

    // Show the clicked section only
    section.style.display = isVisible ? "none" : "block";
}







