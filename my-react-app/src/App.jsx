import { useState } from "react";
import "./App.css";

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  function calculate() {
    if (num1 === "" || num2 === "") return;
    setResult(Number(num1) * Number(num2));
  }

  function clear() {
    setNum1("");
    setNum2("");
    setResult("");
  }

  return (
    <div className="Calculator">
      <h1>Multiplication</h1>
      <h2>Enter two numbers:</h2>

      <input
        type="number"
        placeholder="First number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />

      <input
        type="number"
        placeholder="Second number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <div>
        <h2>Result: {result}</h2>
        <button onClick={calculate}>Calculate</button>
        <button onClick={clear}>Clear</button>
      </div>
    </div>
  );
}

function Bpp() {
  return <App />;
}

export { App, Bpp };