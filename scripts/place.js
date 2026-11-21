// Display the current year
const currentYear = new Date().getFullYear();
document.querySelector("#currentyear").textContent = currentYear;

// Display the last modified date
document.querySelector("#lastmodified").textContent = document.lastModified;

// Static weather values (Celsius and km/h)
const temperature = 20;
const windSpeed = 10;

// Calculate wind chill
function calculateWindChill(temp, speed) {
    return 13.12 + (0.6215 * temp) - (11.37 * Math.pow(speed, 0.16)) +
        (0.3965 * temp * Math.pow(speed, 0.16));
}

// Check whether wind chill calculation is possible
if (temperature <= 10 && windSpeed > 4.8) {
    const windChill = calculateWindChill(temperature, windSpeed);
    document.querySelector("#windchill").textContent = `${windChill.toFixed(1)} °C`;
} else {
    document.querySelector("#windchill").textContent = "N/A";
}// Display the current year
const currentYear = new Date().getFullYear();
document.querySelector("#currentyear").textContent = currentYear;

// Display the last modified date
document.querySelector("#lastmodified").textContent = document.lastModified;

// Static weather values (Celsius and km/h)
const temperature = 20;
const windSpeed = 10;

// Calculate wind chill
function calculateWindChill(temp, speed) {
    return 13.12 + (0.6215 * temp) - (11.37 * Math.pow(speed, 0.16)) +
        (0.3965 * temp * Math.pow(speed, 0.16));
}

// Check whether wind chill calculation is possible
if (temperature <= 10 && windSpeed > 4.8) {
    const windChill = calculateWindChill(temperature, windSpeed);
    document.querySelector("#windchill").textContent = `${windChill.toFixed(1)} °C`;
} else {
    document.querySelector("#windchill").textContent = "N/A";
}