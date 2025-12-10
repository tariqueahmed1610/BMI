function exercise1() {
    let output = "";
    let name = prompt("Enter your name:");
    let birthYear = prompt("Enter your birth year:");

    if(!name || !birthYear || isNaN(birthYear)) {
        output = "Invalid input. Please enter a valid name and birth year.";
    } else {
        birthYear = Number(birthYear);
        const currentYear = new Date().getFullYear();
        if(birthYear > currentYear || birthYear < 1900) {
            output = "Invalid birth year.";
        } else {
            const age = currentYear - birthYear;
            output = `Hello ${name}, your age is ${age}.\n`;
            output += age >= 18 ? "You are an Adult." : "You are a Minor.";
        }
    }
    document.getElementById("output").innerText = output;
}

function exercise2() {
    let output = "";
    let choice = prompt("Choose conversion:\n1: Fahrenheit to Celsius\n2: Celsius to Fahrenheit");
    if(choice !== "1" && choice !== "2") {
        output = "Invalid choice!";
    } else {
        let temp = prompt("Enter temperature to convert:");
        if(temp === null || temp.trim() === "" || isNaN(temp)) {
            output = "Invalid temperature input!";
        } else {
            temp = Number(temp);
            let converted;
            if(choice === "1") {
                converted = ((temp - 32) / 1.8).toFixed(2);
                output = `${temp}°F = ${converted}°C`;
            } else {
                converted = ((temp * 1.8) + 32).toFixed(2);
                output = `${temp}°C = ${converted}°F`;
            }
        }
    }
    document.getElementById("output").innerText = output;
}

function exercise3and4() {
    let output = "";
    let weight = prompt("Enter your weight in pounds (lb):");
    let height = prompt("Enter your height in inches (in):");
    if(!weight || !height || isNaN(weight) || isNaN(height)) {
        output = "Invalid input for weight or height!";
    } else {
        weight = Number(weight);
        height = Number(height);
        let bmi = ((weight / (height * height)) * 703).toFixed(1);
        let category = "";
        if(bmi < 18.5) category = "Underweight";
        else if(bmi < 25) category = "Normal";
        else if(bmi < 30) category = "Overweight";
        else category = "Obese";
        output = `Your BMI is ${bmi}. Category: ${category}`;
    }
    document.getElementById("output").innerText = output;
}

function exercise5() {
    let output = "";
    let secretNumber = Math.floor(Math.random() * 10) + 1;
    let attempts = 3;
    let guessed = false;

    for(let i=0; i<attempts; i++) {
        let guess = prompt(`Guess the number (1-10). Attempt ${i+1} of ${attempts}:`);
        if(guess === null) {
            output = "Game cancelled.";
            break;
        }
        guess = Number(guess);
        if(isNaN(guess) || guess < 1 || guess > 10) {
            alert("Invalid guess. Enter a number 1-10.");
            i--;
            continue;
        }
        if(guess === secretNumber) {
            output = "Congratulations! You guessed the number.";
            guessed = true;
            break;
        } else if(guess > secretNumber) {
            alert("Too High!");
        } else {
            alert("Too Low!");
        }
    }
    if(!guessed && output==="") output = `Game over. The number was ${secretNumber}.`;
    document.getElementById("output").innerText = output;
}

function exercise6() {
    let output = "";
    let subjects = ["Math", "English", "Physics", "Chemistry", "Computer"];
    let totalMarks = 0;
    let maxMarks = subjects.length * 100;

    for(let i=0; i<subjects.length; i++) {
        let mark = prompt(`Enter marks for ${subjects[i]} (0-100):`);
        if(mark === null || mark.trim() === "" || isNaN(mark) || mark < 0 || mark > 100) {
            alert("Invalid mark. Try again.");
            i--;
            continue;
        }
        totalMarks += Number(mark);
    }

    let percentage = ((totalMarks / maxMarks) * 100).toFixed(2);
    let grade = "";
    if(percentage >= 80) grade = "A";
    else if(percentage >= 60) grade = "B";
    else grade = "Fail";

    output = `Total Marks: ${totalMarks}/${maxMarks}\nPercentage: ${percentage}%\nGrade: ${grade}`;
    document.getElementById("output").innerText = output;
}

function exercise7() {
    let output = "";
    let option = prompt(`Daily Utilities Toolkit:
1: Format Name
2: Generate 4-digit OTP
3: Search City
4: Show Today's Date
5: Mini Calculator
Enter your choice (1-5):`);

    switch(option) {
        case "1":
            let rawName = prompt("Enter your name:");
            if(!rawName) output = "Invalid input!";
            else {
                output = rawName.split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(" ");
            }
            break;
        case "2":
            output = "Your 4-digit OTP: " + (Math.floor(1000 + Math.random()*9000));
            break;
        case "3":
            let cities = ["Karachi","Lahore","Islamabad"];
            let search = prompt("Enter city to search:");
            if(!search) output = "Invalid input!";
            else {
                let found = cities.some(c => c.toLowerCase() === search.toLowerCase());
                output = found ? `${search} is found.` : `${search} is not found.`;
            }
            break;
        case "4":
            let today = new Date();
            let day = String(today.getDate()).padStart(2,'0');
            let month = String(today.getMonth()+1).padStart(2,'0');
            let year = today.getFullYear();
            output = `Today's date: ${day}/${month}/${year}`;
            break;
        case "5":
            let num1 = prompt("Enter first number:");
            let num2 = prompt("Enter second number:");
            let op = prompt("Choose operation: +, -, *, /");
            if(isNaN(num1) || isNaN(num2) || !num1 || !num2) output = "Invalid numbers!";
            else {
                num1 = Number(num1);
                num2 = Number(num2);
                let result;
                if(op === "+") result = num1 + num2;
                else if(op === "-") result = num1 - num2;
                else if(op === "*") result = num1 * num2;
                else if(op === "/") result = num2 === 0 ? "Cannot divide by zero!" : num1/num2;
                else result = "Invalid operation!";
                output = `Result: ${result}`;
            }
            break;
        default:
            output = "Invalid option!";
    }
    document.getElementById("output").innerText = output;
}
