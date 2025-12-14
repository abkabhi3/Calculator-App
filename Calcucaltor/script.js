const display = document.getElementById("num1");
const buttons = document.querySelectorAll("button");

let currentValue = "";
let previousValue = "";
let operator = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    let value = button.innerText.trim();

    // AC
    if (value === "AC") {
      currentValue = "";
      previousValue = "";
      operator = "";
      display.value = 0;
      return;
    }

    // DE
    if (value === "DE") {
      currentValue = currentValue.slice(0, -1);
      display.value = currentValue || 0;
      return;
    }

    // Decimal (, -> .)
    if (value === ",") {
      if (currentValue.includes(".")) return;
      currentValue += ".";
      display.value = currentValue;
      return;
    }

    // Operator (+ - * / %)
    if (["+", "-", "*", "/", "%"].includes(value)) {
      if (currentValue === "") return;
      previousValue = currentValue;
      operator = value;
      currentValue = "";   // ❗ display clear, symbol NOT shown
      return;
    }

    // Equal
    if (value === "=") {
      if (previousValue === "" || currentValue === "") return;

      let a = Number(previousValue);
      let b = Number(currentValue);
      let result;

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
          result = b !== 0 ? a / b : "Error";
          break;
        case "%":
          result = a % b;
          break;
      }

      display.value = result;
      currentValue = result.toString();
      previousValue = "";
      operator = "";
      return;
    }

    // Numbers only
    if (!isNaN(value)) {
      currentValue += value;
      display.value = currentValue;
    }
  });
});
