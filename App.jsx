import React, { useState } from 'react';  
import './App.css';

function App() {
  
  const [count, setCount] = useState(0); 

  return (
    <div className="profile-container">
      <h1>Counter App</h1>
      
      <div className="counter-box">
        
        <h2>Count: {count}</h2>

        <button onClick={() => setCount(count + 1)}>Increase</button>
        <button onClick={() => setCount(count - 1)}>Decrease</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
}

export default App;