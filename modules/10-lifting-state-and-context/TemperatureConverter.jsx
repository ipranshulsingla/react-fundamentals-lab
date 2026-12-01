import { useState } from 'react';

const toCelsius = (f) => ((f - 32) * 5) / 9;
const toFahrenheit = (c) => (c * 9) / 5 + 32;

/**
 * No state here. Props: label, value, onChange (called with the new string).
 */
export function TemperatureInput({ label, value, onChange }) {
  return (
    <label>
      {label} <input />
    </label>
  );
}

/**
 * Task A: owns the single source of truth ({ scale, value } of whatever was typed last).
 */
export default function TemperatureConverter() {
  return (
    <div>
      <TemperatureInput label="Celsius" />
      <TemperatureInput label="Fahrenheit" />
    </div>
  );
}

void useState, void toCelsius, void toFahrenheit; // delete once used
