let displayValue = '0';
let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;

function updateDisplay() {
  document.getElementById('display').value = displayValue;
}

function appendNumber(number) {
  if (waitingForSecondNumber) {
    displayValue = number;
    waitingForSecondNumber = false;
  } else {
    displayValue = displayValue === '0' ? number : displayValue + number;
  }
  updateDisplay();
}

function setOperator(nextOperator) {
  const inputValue = parseFloat(displayValue);

  if (operator && waitingForSecondNumber) {
    operator = nextOperator;
    return;
  }

  if (firstNumber === null) {
    firstNumber = inputValue;
  } else if (operator) {
    const result = calculateResult(firstNumber, inputValue, operator);
    displayValue = String(result);
    firstNumber = result;
  }

  waitingForSecondNumber = true;
  operator = nextOperator;
  updateDisplay();
}

function calculateResult(first, second, op) {
  switch (op) {
    case '+':
      return first + second;
    case '-':
      return first - second;
    case '*':
      return first * second;
    case '/':
      return second === 0 ? 'Error' : first / second;
    default:
      return second;
  }
}

function calculate() {
  if (operator === null || waitingForSecondNumber) {
    return;
  }

  const secondNumber = parseFloat(displayValue);
  const result = calculateResult(firstNumber, secondNumber, operator);
  displayValue = String(result);
  firstNumber = null;
  operator = null;
  waitingForSecondNumber = false;
  updateDisplay();
}

function clearDisplay() {
  displayValue = '0';
  firstNumber = null;
  operator = null;
  waitingForSecondNumber = false;
  updateDisplay();
}

updateDisplay();
