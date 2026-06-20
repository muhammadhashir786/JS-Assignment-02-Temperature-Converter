// alert("Enter your temperature and I will convert into Celsius & Fahrenheit");

let temperature = +prompt("Enter your temperature and I will convert into Fahrenheit & Celsius:");

alert(`Temperature: ${temperature}℃ = ${Math.round(temperature * 9 / 5 + 32)}°F \nTemperature: ${temperature}°F = ${Math.round((temperature - 32) * 5 / 9)}℃`)