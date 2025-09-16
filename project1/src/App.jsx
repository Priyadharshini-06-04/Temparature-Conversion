import React, { useState } from 'react';

function TemperatureConverter() {
  const [celsius, setCelsius] = useState('');
  const [fahrenheit, setFahrenheit] = useState('');

  const handleCelsiusChange = (e) => {
    const value = e.target.value;
    setCelsius(value);
    if (value === '') {
      setFahrenheit('');
    } else {
      const fahr = (parseFloat(value) * 9) / 5 + 32;
      setFahrenheit(fahr.toFixed(2)); // Round to 2 decimal places
    }
  };

  const handleFahrenheitChange = (e) => {
    const value = e.target.value;
    setFahrenheit(value);
    if (value === '') {
      setCelsius('');
    } else {
      const cel = ((parseFloat(value) - 32) * 5) / 9;
      setCelsius(cel.toFixed(2)); // Round to 2 decimal places
    }
  };

  return (
    <div>
      <h1>Temperature Converter</h1>
      <div>
        <label>Celsius:</label>
        <input
          type="number"
          value={celsius}
          onChange={handleCelsiusChange}
        />
      </div>
      <div>
        <label>Fahrenheit:</label>
        <input
          type="number"
          value={fahrenheit}
          onChange={handleFahrenheitChange}
        />
      </div>
    </div>
  );
}

export default TemperatureConverter;