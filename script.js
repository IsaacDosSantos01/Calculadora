let runningTotal = 0;
let buffer = "0";
let previousOperator = null;
let acabouDeCalcular = false;

const screen = document.querySelector(".screen");

function buttonClick(value) {
  if (isNaN(value)) {
    handleSymbol(value);
  } else {
    handleNumber(value);
  }
  screen.innerText = buffer;
}

function handleSymbol(symbol) {
  switch (symbol) {
    case "C":
      buffer = "0";
      runningTotal = 0;
      break;
    case "=":
      if (previousOperator === null) {
        return;
      }
      flushOperation(parseFloat(buffer));
      previousOperator = null;
      buffer = String(runningTotal);
      acabouDeCalcular = true;
      runningTotal = 0;
      break;
    case "←":
      if (buffer.length === 1) {
        buffer = "0";
      } else {
        buffer = buffer.substring(0, buffer.length - 1);
      }
      break;
    case ".":
      if (!buffer.includes(".")) {
        buffer += ".";
      }
      break;
    case "+":
    case "-":
    case "−":
    case "×":
    case "÷":
      handleMath(symbol);
      break;
  }
}

function handleMath(symbol) {
  if (buffer === "0") {
    return;
  }

  const floatBuffer = parseFloat(buffer);

  if (runningTotal === 0) {
    runningTotal = floatBuffer;
  } else {
    flushOperation(floatBuffer);
  }
  previousOperator = symbol;
  buffer = "0";
}

function flushOperation(floatBuffer) {
    if (previousOperator === '+') {
        runningTotal += floatBuffer;
        } else if (previousOperator === '-' || previousOperator === '−') {
        runningTotal -= floatBuffer;
    } else if (previousOperator === '×') {
        runningTotal *= floatBuffer;
    } else if (previousOperator === '÷') {
        runningTotal /= floatBuffer;
    }
    runningTotal = parseFloat(runningTotal.toFixed(10));
}

function handleNumber(numberString) {
  if (acabouDeCalcular) {
    buffer = "0";
    acabouDeCalcular = false;
  }
  if (buffer === "0") {
    buffer = numberString;
  } else {
    buffer += numberString;
  }
}

function init() {
  document
    .querySelector(".calc-buttons")
    .addEventListener("click", function (event) {
      if (event.target.tagName === "BUTTON") {
        buttonClick(event.target.innerText);
      }
    });
}

init();

document.addEventListener("keydown", function (event) {
  const teclas = {
    "+": "+",
    "-": "-",
    "*": "×",
    "/": "÷",
    ".": ".",
    ",": ".",
    Enter: "=",
    Backspace: "←",
    Escape: "C",
  };

  if (event.key >= "0" && event.key <= "9") {
    buttonClick(event.key);
  } else if (teclas[event.key]) {
    event.preventDefault();
    buttonClick(teclas[event.key]);
  }
});
