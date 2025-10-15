import React, { useState } from "react";
import "../App.css";

const Findev = () => {
    const [number1, setNumber1] = useState("");
    const [number2, setNumber2] = useState("");
    const [sum, setSum] = useState("");

    function calculate() {
        if (number1 === "" || number2 === "") {
            setSum("Please enter both numbers");
            return;
        }

        const result = Number(number1) + Number(number2);
        setSum(result);
    }

    return (
        <div align="center">
            <br />
            <h2>Sum of 2 Numbers</h2>
            <input
                placeholder="Enter first number"
                type="number"
                value={number1}
                onChange={(e) => setNumber1(e.target.value)}
            />
            <br />
            <br />
            <input
                placeholder="Enter second number"
                type="number"
                value={number2}
                onChange={(e) => setNumber2(e.target.value)}
            />
            <br />
            <br />
            <input placeholder="Result" type="number" value={sum} readOnly />
            <br />
            <br />
            <button onClick={calculate}>Find</button>
        </div>
    );
};

export default Findev;