// Utility function to check for positive integers (including 0)
function isValidPositiveInteger(value) {
    const num = Number(value);
    return Number.isInteger(num) && num >= 0;
  }
  
  function calculate() {
    const left = document.getElementById("leftOperand").value;
    const right = document.getElementById("rightOperand").value;
    const operator = document.getElementById("operator").value;
  
    if (!isValidPositiveInteger(left) || !isValidPositiveInteger(right)) {
      alert("Error :(");
      return;
    }
  
    const a = parseInt(left, 10);
    const b = parseInt(right, 10);
    let result;
  
    if ((operator === "/" || operator === "%") && b === 0) {
      alert("It's over 9000!");
      console.log("It's over 9000!");
      return;
    }
  
    switch (operator) {
      case "+":
        result = a + b;
        break;
      case "-":
        result = a - b;
        break;
      case "*":
        result = a * b;
        break;
      case "/":
        result = a / b;
        break;
      case "%":
        result = a % b;
        break;
      default:
        alert("Error :(");
        return;
    }
  
    alert(`Result: ${result}`);
    console.log("Result:", result);
  }
  
  // Add event listener to the button
  document.getElementById("calculateBtn").addEventListener("click", calculate);
  
  // Reminder every 30 seconds
  setInterval(() => {
    alert("Please, use me...");
  }, 30000);
  