import React, { useState } from "react";

function Findev() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState("");

  const checkEvenOdd = () => {
    if (number === "") return;
    setResult(number % 2 === 0 ? "Even" : "Odd");
  };

  return (
    <div>
      <h2>Even / Odd Finder</h2>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        placeholder="Enter a number"
      />
      <button onClick={checkEvenOdd}>Check</button>

      {result && <p>The number is {result}.</p>}
    </div>
  );
}

export default Findev;