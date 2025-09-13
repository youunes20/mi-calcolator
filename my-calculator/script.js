document.addEventListener('DOMContentLoaded', () => {
    const display = document.querySelector('.result');
    const buttons = document.querySelectorAll('.btn');

    let currentInput = '0';
    let firstOperand = null;
    let operator = null;
    let waitForSecondOperand = false;

    function updateDisplay() {
        if (currentInput.length > 12) {
            display.textContent = parseFloat(currentInput).toExponential(5);
        } else {
            display.textContent = currentInput;
        }
    }

    // New function to handle button clicks (both from mouse and keyboard)
    function handleButtonClick(value) {
        if (!isNaN(value) || value === '.') {
            if (waitForSecondOperand) {
                currentInput = value;
                waitForSecondOperand = false;
            } else {
                if (currentInput === '0' && value !== '.') {
                    currentInput = value;
                } else if (value === '.' && currentInput.includes('.')) {
                    return;
                } else {
                    currentInput += value;
                }
            }
        } else if (value === 'AC') {
            currentInput = '0';
            firstOperand = null;
            operator = null;
            waitForSecondOperand = false;
        } else if (value === 'DEL') {
            currentInput = currentInput.slice(0, -1);
            if (currentInput === '') {
                currentInput = '0';
            }
        } else if (value === '=') {
            if (operator && firstOperand !== null) {
                const secondOperand = parseFloat(currentInput);
                let result;
                if (operator === '+') {
                    result = firstOperand + secondOperand;
                } else if (operator === '-') {
                    result = firstOperand - secondOperand;
                } else if (operator === '*') {
                    result = firstOperand * secondOperand;
                } else if (operator === '/') {
                    if (secondOperand === 0) {
                        currentInput = "Error";
                        firstOperand = null;
                        operator = null;
                        waitForSecondOperand = false;
                        updateDisplay();
                        return;
                    }
                    result = firstOperand / secondOperand;
                } else if (operator === '%') {
                    result = firstOperand % secondOperand;
                }
                currentInput = result.toString();
                firstOperand = null;
                operator = null;
                waitForSecondOperand = true;
            }
        } else {
            if (firstOperand === null) {
                firstOperand = parseFloat(currentInput);
            } else if (operator && !waitForSecondOperand) {
                const result = calculate(firstOperand, parseFloat(currentInput), operator);
                currentInput = result.toString();
                firstOperand = result;
            }
            operator = value;
            waitForSecondOperand = true;
        }

        updateDisplay();
    }

    function calculate(first, second, op) {
        if (op === '+') return first + second;
        if (op === '-') return first - second;
        if (op === '*') return first * second;
        if (op === '/') return first / second;
        if (op === '%') return first % second;
        return second;
    }

    // Event listener for mouse clicks on calculator buttons
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            handleButtonClick(e.target.dataset.value);
        });
    });

    // Event listener for keyboard presses
    document.addEventListener('keydown', (e) => {
        const key = e.key;
        
        // Map keyboard keys to calculator button values
        let buttonValue;
        if (!isNaN(key) || key === '.') {
            buttonValue = key;
        } else if (key === 'Enter') {
            e.preventDefault(); // Prevent the default action (e.g., form submission)
            buttonValue = '=';
        } else if (key === '+') {
            buttonValue = '+';
        } else if (key === '-') {
            buttonValue = '-';
        } else if (key === '*') {
            buttonValue = '*';
        } else if (key === '/') {
            buttonValue = '/';
        } else if (key === 'Backspace') {
            buttonValue = 'DEL';
        } else if (key === 'Delete') {
            buttonValue = 'AC';
        } else if (key === '%') {
            buttonValue = '%';
        }

        if (buttonValue) {
            // Find the corresponding button on the screen and simulate a click
            const button = document.querySelector(`.btn[data-value="${buttonValue}"]`);
            if (button) {
                // Add a visual 'active' class to show feedback
                button.classList.add('active-keyboard');
                setTimeout(() => {
                    button.classList.remove('active-keyboard');
                }, 150);
                
                handleButtonClick(buttonValue);
            }
        }
    });
});