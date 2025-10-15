import React, { useState } from 'react';

function isPrime(num) {
  if (num <= 1) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;
  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}

function PrimeChecker() {
  const [number, setNumber] = useState('');
  const [result, setResult] = useState('');

  const handleCheck = () => {
    const num = parseInt(number);
    if (isNaN(num)) {
      setResult('Please enter a valid number.');
      return;
    }

    const prime = isPrime(num);
    setResult(prime ? `${num} is a prime number.` : `${num} is not a prime number.`);
  };

  return (
    <div>
      <h2>Prime Number Checker</h2>
      <input
        type="text"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        placeholder="Enter a number"
      />
      <button onClick={handleCheck}>Check</button>
      <div>{result}</div>
    </div>
  );
}

export default PrimeChecker;
