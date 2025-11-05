const calculatorContainer = document.getElementById('calculator_container');
const displayArea = document.querySelector('.display_area');

calculatorContainer.addEventListener('click', e => {
    if (e.target.nodeName === 'BUTTON') {
        switch (e.target.textContent) {
            case 'C':
                clear();
                break;
            case '=':
                evaluate();
                break;
            default:
                addToDisplayArea(e.target.textContent);
        }
    }
});

function clear(){
    displayArea.textContent ="";
}

function addToDisplayArea (value){
    displayArea.textContent = displayArea.textContent + value;
}

function evaluate() {
    try {
        let calculation = math.evaluate(displayArea.textContent);
        displayArea.textContent = calculation;
    } catch (error) {
        displayArea.textContent = 'Invalid Operation';
        console.error(error);
    }
    
}