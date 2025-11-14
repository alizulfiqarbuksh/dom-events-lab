/*-------------------------------- Constants --------------------------------*/
const calculator = document.querySelector('#calculator');
const display = document.querySelector('.display');

/*-------------------------------- Variables --------------------------------*/
let num1 = "";
let operator = "";
let num2 = "";

/*------------------------ Cached Element References ------------------------*/

/*-------------------------------- Functions --------------------------------*/

function displayValue () {

  display.textContent = `${num1} ${operator} ${num2}` ;

};

function result () {

  if (operator === "+") {
    let result = Number(num1) + Number(num2);
    return result;
  }

  if (operator === "-") {
    let result = Number(num1) - Number(num2);
    return result;
  }

  if (operator === "*") {
    let result = Number(num1) * Number(num2);
    return result;
  }

  if (operator === "/") {
    let result = Number(num1) / Number(num2);
    return result;
  }

};

/*----------------------------- Event Listeners -----------------------------*/

calculator.addEventListener('click', (event) => {

  
  if (event.target.classList.contains('number')) {
    
    if (operator === "") {

      num1 += event.target.innerText;
      display.textContent = "";
      displayValue();

    }
    else {
      num2 += event.target.innerText;
      display.textContent = "";
      displayValue();
    }
    
  }

  if (event.target.classList.contains('operator') && operator === "") {
    
    operator = event.target.innerText
    displayValue();

  }

  if (event.target.classList.contains('equals') && event.target.innerText !== "C") {
    
    resultValue = result();
    display.textContent = resultValue;

  }

  if (event.target.innerText === "C") {
    display.textContent = "";
    num1 = "";
    operator = "";
    num2 = "";
  };

});
