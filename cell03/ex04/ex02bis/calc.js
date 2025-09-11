$(document).ready(function () {
  
  function isValidPositiveInteger(value) {
    const num = Number(value);
    return Number.isInteger(num) && num >= 0;
  }

  function calculate() {
    const left = $('#leftOperand').val();
    const right = $('#rightOperand').val();
    const operator = $('#operator').val();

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

  $('#calculateBtn').on('click', calculate);

  setInterval(() => {
    alert("Please, use me...");
  }, 30000);
});
