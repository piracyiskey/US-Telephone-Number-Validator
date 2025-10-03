const userInput = document.getElementById('user-input');
const checkBtn = document.getElementById('check-btn');
const clearBtn = document.getElementById('clear-btn');
const resultsDiv = document.getElementById('results-div');
const phoneRegex = /^(1\s?)?(\(\d{3}\)|\d{3})([\s\-])?\d{3}([\s\-])?\d{4}$/;

checkBtn.addEventListener('click', () => {
    const userInputValue = userInput.value.trim();
    if (userInputValue) {
        const resultElement = document.createElement('div');
        if (phoneRegex.test(userInputValue)) {
            resultElement.textContent = `Valid US number: ${userInputValue}`;
            resultElement.className = 'valid';
        } else {
            resultElement.textContent = `Invalid US number: ${userInputValue}`;
            resultElement.className = 'invalid';
        }
        resultsDiv.appendChild(resultElement);
        userInput.value = ''; 
    } else {
        alert("Please provide a phone number");
    }
});

clearBtn.addEventListener('click', () => {
    userInput.value = '';
    resultsDiv.innerHTML = ''; 
}); 

userInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        checkBtn.click();
    }
});

