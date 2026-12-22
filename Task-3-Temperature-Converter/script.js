
const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const convertBtn = document.getElementById("convertBtn");

const errorMessage = document.getElementById("error");

const celsiusResult = document.getElementById("celsius");
const fahrenheitResult = document.getElementById("fahrenheit");
const kelvinResult = document.getElementById("kelvin");

convertBtn.addEventListener("click", function () {

    const temperature = temperatureInput.value.trim();
    const unit = unitSelect.value;

    // Clear previous error
    errorMessage.textContent = "";

    // Validate empty input
    if (temperature === "") {
        errorMessage.textContent = "Please enter a temperature!";
        return;
    }

    const value = Number(temperature);

    // Validate numeric input
    if (!Number.isFinite(value)) {
        errorMessage.textContent = "Please enter a valid number!";
        return;
    }

    let celsius;

    // Convert input to Celsius
    if (unit === "celsius") {
        celsius = value;
    } 
    else if (unit === "fahrenheit") {
        celsius = (value - 32) * 5 / 9;
    } 
    else if (unit === "kelvin") {
        celsius = value - 273.15;
    }

    // Absolute zero validation
    if (celsius < -273.15) {
        errorMessage.textContent =
            "Temperature cannot be below absolute zero!";
        return;
    }

    // Convert Celsius to other units
    const fahrenheit = (celsius * 9 / 5) + 32;
    const kelvin = celsius + 273.15;

    // Display results
    celsiusResult.textContent =
        "Celsius: " + celsius.toFixed(2) + " °C";

    fahrenheitResult.textContent =
        "Fahrenheit: " + fahrenheit.toFixed(2) + " °F";

    kelvinResult.textContent =
        "Kelvin: " + kelvin.toFixed(2) + " K";

});
