import React, { useState } from "react";
import './CounterApp.css';

const CounterFunctional = () => {
  const [count, setCount] = useState(0);

  const handleIncr = () => {
    setCount(count + 1);
  }
  const handleDecr = () => {
    setCount(count - 1);
  }
  const handleReset = () => {
    setCount(0);
  }
  return (
    <div id="container">
      <h1 >Counter: {count}</h1>
      <button onClick={handleIncr} className="inc">Increment</button>
      <button onClick={handleDecr} className="dec">Decrement</button> <br />
      <button onClick={handleReset} className="res">Reset</button>
    </div>
  )
}
export default CounterFunctional;

