function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) {
    return "Cannot divide by zero";
  }
  return a / b;
}

function calculate(operation) {
  const x = document.getElementById("num1").value;
  const y = document.getElementById("num2").value;
  const result = document.getElementById("result");

  if (x === "" || y === "") {
    result.textContent = "Please enter both numbers";
  } else {
    result.textContent = "Result: " + operation(Number(x), Number(y));
  }
}

document.getElementById("addBtn").addEventListener("click", () => calculate(add));
document.getElementById("subBtn").addEventListener("click", () => calculate(subtract));
document.getElementById("mulBtn").addEventListener("click", () => calculate(multiply));
document.getElementById("divBtn").addEventListener("click", () => calculate(divide));
