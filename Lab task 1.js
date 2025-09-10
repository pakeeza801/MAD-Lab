// 1. ADD function
function add(a, b) {
    if (a === undefined) {
        console.log("First argument is missing");
        return;
    }
    if (b === undefined) {
        console.log("Second argument is missing");
        return;
    }
    return a + b;
}

// 2. SUBTRACT function 
function subtract(a = 0, b = 0) {
    return a - b;
}

// 3. MULTIPLY function 
function multiply(...numbers) {
    return numbers.reduce((acc, num) => acc * num, 1);
}

// 4. DIVIDE function 
function divide() {
    if (arguments.length < 2) {
        console.log("Need at least two numbers to divide");
        return;
    }
    let result = arguments[0];
    for (let i = 1; i < arguments.length; i++) {
        result /= arguments[i];
    }
    return result;
}

console.log("Add(5, 10):", add(5, 10));         
console.log("Add(5):", add(5));                 
console.log("Subtract(20, 5):", subtract(20, 5)); 
console.log("Subtract(20):", subtract(20));       
console.log("Multiply(2, 3, 4):", multiply(2, 3, 4)); 
console.log("Divide(100, 2, 5):", divide(100, 2, 5)); 
