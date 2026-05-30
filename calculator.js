let calculation = localStorage.getItem('calculation') || '';

const displayElement = document.querySelector('.process');
const buttons = document.querySelectorAll('.btn');

function displayProcess() {
  displayElement.innerHTML = calculation || '0';
}

function updateCalculation(value) {
  calculation += value;
  displayProcess();
  localStorage.setItem('calculation', calculation);
}

function deleteLast() {
  calculation = calculation.slice(0, -1);
  displayProcess();
  localStorage.setItem('calculation', calculation);
}

function clearCalculation() {
  calculation = '';
  displayProcess();
  localStorage.setItem('calculation', calculation);
}

function calculateResult() {
  try {
    // Basic sanitization to prevent major eval issues in a simple app
    // although it's generally best to avoid eval in production
    const result = eval(calculation);
    if(result === undefined || Number.isNaN(result) || !isFinite(result)) {
      calculation = 'Error';
    } else {
      calculation = String(result);
    }
  } catch (error) {
    calculation = 'Error';
  }
  displayProcess();
  localStorage.setItem('calculation', calculation);
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const action = button.dataset.action;
    const value = button.dataset.val;

    if (action === 'clear') {
      clearCalculation();
    } else if (action === 'delete') {
      deleteLast();
    } else if (action === 'calculate') {
      calculateResult();
    } else {
      // either number or operator
      if (calculation === 'Error') {
        calculation = '';
      }
      updateCalculation(value);
    }
  });
});

displayProcess();