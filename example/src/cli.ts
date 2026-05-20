import { celsiusToFahrenheit, fahrenheitToCelsius, celsiusToKelvin, kelvinToCelsius } from './temperature.js';

const args = process.argv.slice(2);
const [valueStr, direction] = args;

if (!valueStr || !direction) {
  console.error('Usage: temp-convert <value> <c-to-f|f-to-c|c-to-k|k-to-c>');
  process.exit(1);
}

const value = Number(valueStr);
if (Number.isNaN(value)) {
  console.error(`Invalid number: ${valueStr}`);
  process.exit(1);
}

let result: number;
switch (direction) {
  case 'c-to-f':
    result = celsiusToFahrenheit(value);
    break;
  case 'f-to-c':
    result = fahrenheitToCelsius(value);
    break;
  case 'c-to-k':
    result = celsiusToKelvin(value);
    break;
  case 'k-to-c':
    result = kelvinToCelsius(value);
    break;
  default:
    console.error(`Unknown direction: ${direction}`);
    process.exit(1);
}

console.log(result);
