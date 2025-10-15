import React, { useState } from "react";

function Fact() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState(null);

  const handleCalculate = () => {
    let fact = 1;
    for (let i = 1; i <= number; i++) fact *= i;
    setResult(fact);
  };

  return (
    <div>
      <h2>Factorial Calculator</h2>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        placeholder="Enter a number"
      />
      <button onClick={handleCalculate}>Calculate</button>

      {result !== null && <p>Factorial: {result}</p>}
    </div>
  );
}

export default Fact;