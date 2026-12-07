import { useState } from 'react';

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");

function mulNum(a,b) {
  return a * b;
}
  const result = mulNum(num1, num2);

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
      <button onClick={() => setNum1(mulNum(num1, num2))}>
        Calculate Product
      </button>
    </div>
  );
}

export default App;