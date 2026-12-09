import { useState } from 'react';

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState()

  function mulNum(a, b) {
    return a * b;
  }

  return (
    <div className="App">
      <h1>multiplication</h1>
      <h2>Enter two numbers: </h2>
      <input
        type="number"
        value={num1}
        onChange={(e) => setNum1(Number(e.target.value))}
      />
      <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(Number(e.target.value))}
      />
    <div>
      <input type="number" value={result} readOnly />
      <button onClick={() => {setNum1(""); setNum2("");}}>Clear</button>
      <button onClick={() => setNum1(num1) && setNum2(num2)}>Calculate</button>
    </div>
    </div>
  );
}

function Bpp() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState()

  function mulNum(a, b) {
    return a * b;
  }

  return (
    <div className="App">
      <h1>multiplication</h1>
      <h2>Enter two numbers: </h2>
      <input
        type="number"
        value={num1}
        onChange={(e) => setNum1(Number(e.target.value))}
      />
      <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(Number(e.target.value))}
      />
    <div>
      <input type="number" value={result} readOnly />
      <button onClick={() => {setNum1(""); setNum2("");}}>Clear</button>
      <button onClick={() => setNum1(num1) && setNum2(num2)}>Calculate</button>
    </div>
    </div>
  );
}
export default App;