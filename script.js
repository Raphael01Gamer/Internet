function calculate() {
    const userInput = document.getElementById('userInput').value;
    const expression = convertToMathExpression(userInput);
    try {
        const result = math.evaluate(expression);
        document.getElementById('result').innerText = result;
    } catch (error) {
        document.getElementById('result').innerText = 'Invalid expression';
    }
}

function convertToMathExpression(text) {
    let expression = text.toLowerCase();
    expression = expression.replace(/quanto é/g, '');
    expression = expression.replace(/mais/g, '+');
    expression = expression.replace(/menos/g, '-');
    expression = expression.replace(/vezes/g, '*');
    expression = expression.replace(/dividido por/g, '/');
    return expression;
}