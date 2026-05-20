import { describe, it, expect } from 'vitest';
import {
  celsiusToFahrenheit,
  fahrenheitToCelsius,
  celsiusToKelvin,
  kelvinToCelsius,
} from '../src/temperature.js';

describe('celsiusToFahrenheit', () => {
  it('converts 0°C to 32°F', () => {
    expect(celsiusToFahrenheit(0)).toBe(32);
  });
  it('converts 100°C to 212°F', () => {
    expect(celsiusToFahrenheit(100)).toBe(212);
  });
  it('converts -40°C to -40°F', () => {
    expect(celsiusToFahrenheit(-40)).toBe(-40);
  });
});

describe('fahrenheitToCelsius', () => {
  it('converts 32°F to 0°C', () => {
    expect(fahrenheitToCelsius(32)).toBe(0);
  });
  it('converts 212°F to 100°C', () => {
    expect(fahrenheitToCelsius(212)).toBe(100);
  });
  it('converts -40°F to -40°C', () => {
    expect(fahrenheitToCelsius(-40)).toBe(-40);
  });
});

describe('celsiusToKelvin', () => {
  it('converts 0°C to 273.15 K', () => {
    expect(celsiusToKelvin(0)).toBe(273.15);
  });
  it('converts -273.15°C to 0 K (absolute zero)', () => {
    expect(celsiusToKelvin(-273.15)).toBe(0);
  });
});

describe('kelvinToCelsius', () => {
  it('converts 273.15 K to 0°C', () => {
    expect(kelvinToCelsius(273.15)).toBe(0);
  });
  it('converts 0 K to -273.15°C (absolute zero)', () => {
    expect(kelvinToCelsius(0)).toBe(-273.15);
  });
});
