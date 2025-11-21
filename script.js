console.log("Hello world!")
/*
const inputValue = document.querySelector("#inputValue").value;
const fromUnit = document.querySelector("#fromUnit").value;
const toUnit = document.querySelector("#toUnit").value;
*/
const kalkuler = document.querySelector("#kalkuler")
console.log(kalkuler)

function convertUnits () {
    const inputValue = parseFloat(document.querySelector('#inputValue').value);
    console.log(inputValue)
    const fromUnit = document.querySelector('#fromUnit').value;
    console.log(fromUnit)
    const toUnit = document.querySelector('#toUnit').value;
    console.log(toUnit)
        
    let result;
    
    
    if (isNaN(inputValue)) {
        document.querySelector('#result').innerText = 'Sett in eit lovlig tall plz.';
        return;
    }else{

    const conversionFactors = {
        meter:1,
        feet: 0.3048, 
        kilometer: 1000,
        deciMeter:0.1,
        centiMeter:0.01,
        millimeter:0.001,
        mil:1000*10,
        nautiskMil:1000*1.8,
        mile:1000*1.6,
    }
    console.log(conversionFactors)

     let valueInMeters = inputValue * conversionFactors[fromUnit];
     console.log(valueInMeters)


    result = valueInMeters / conversionFactors[toUnit];
    console.log(result)

    document.querySelector('#result').textContent = result.toFixed(4);}
    
}

kalkuler.addEventListener("click",convertUnits)

