/*
    Student     : HEMENDHRAN A/L SUBRAMANIAM
    Section     : 37
    Matric No.  : A25DW0326
*/

function toggleTool(toolId, clickedButton)
{
    var cards = document.getElementsByClassName("tool-box");
    for (var i = 0; i < cards.length; i++) { cards[i].classList.remove("active-tool"); }

    var buttons = document.getElementsByClassName("side-tab");
    for (var j = 0; j < buttons.length; j++) { buttons[j].classList.remove("active"); }

    document.getElementById(toolId).classList.add("active-tool");
    clickedButton.classList.add("active");
}

function calculateBMI()
{
    const weight = parseFloat(document.getElementById('bmiWeight').value);
    const height = parseFloat(document.getElementById('bmiHeight').value);

    if (!weight || !height || height <= 0) {
        document.getElementById("bmiResult").textContent = "Invalid input";
        return;}

    const bmi = weight / (height ** 2);
    document.getElementById("bmiResult").textContent = bmi.toFixed(2);
}

function getValues()
{
    const n1 = parseFloat(document.getElementById('number1').value);
    const n2 = parseFloat(document.getElementById('number2').value);
    return [n1, n2];
}

function add()
{
    const [a, b] = getValues();
    document.getElementById('calcResult').textContent = a + b;
}

function subtract() 
{   const [a, b] = getValues();
    document.getElementById('calcResult').textContent = a - b; }

function multiply()
{   const [a, b] = getValues();
    document.getElementById('calcResult').textContent = a * b; }

function divide()
{
    const [a, b] = getValues();

    if (b === 0) {
        document.getElementById('calcResult').textContent = "Cannot divide by 0";
        return;}

    document.getElementById('calcResult').textContent = a / b;
}

function calculateTax() 
{
    const income = parseFloat(document.getElementById("income").value);

    if (isNaN(income) || income < 0) {
        document.getElementById("taxResult").textContent = 0; 
        return;}
    
    let tax = 0;

    if      (income <= 5000)    { tax = 0; } 
    else if (income <= 20000)   { tax = 0 + (income - 5000) * 0.01; }
    else if (income <= 35000)   { tax = 150 + (income - 20000) * 0.03; }
    else if (income <= 50000)   { tax = 600 + (income - 35000) * 0.08; }
    else if (income <= 70000)   { tax = 1800 + (income - 50000) * 0.13; }
    else if (income <= 100000)  { tax = 4400 + (income - 70000) * 0.21; }
    else if (income <= 250000)  { tax = 10700 + (income - 100000) * 0.24; }
    else if (income <= 400000)  { tax = 46700 + (income - 250000) * 0.245; }
    else if (income <= 600000)  { tax = 83450 + (income - 400000) * 0.25; }
    else if (income <= 1000000) { tax = 133450 + (income - 600000) * 0.26; }
    else if (income <= 2000000) { tax = 237450 + (income - 1000000) * 0.28; }
    else                        { tax = 517450 + (income - 2000000) * 0.30; }

    document.getElementById("taxResult").textContent = tax.toFixed(2);
}

function convert(type) 
{ 
    const input = document.getElementById("converterInput").value; 
    const value = parseFloat(input); 
    const resultBox = document.getElementById("unitResult"); // Your <p> element

    if (isNaN(value)) { 
        resultBox.textContent = "Invalid number"; 
        return;}

    let result;

    switch (type) { 
        case "cmTom":
            result = value / 100;
            break;

        case "mToCm":   
            result = value * 100; 
            break; 

        case "mToKm":   
            result = value / 1000; 
            break; 

        case "kmToM": 
            result = value * 1000; 
            break; 

        default: 
            resultBox.textContent = "Error"; 
            return;
    } 

    resultBox.textContent = result; 
}