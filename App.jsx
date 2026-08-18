import React, { useState } from 'react';

const App = () => {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: 'center',}}>
      <h1>Counter</h1>
      <h2>{count}</h2>

      <button onClick={() => setCount(count - 1)}>
        Decrease 
      </button>

      <button onClick={() => setCount(count + 1)} style={{ margin: '0 10px' }}>
        Increase
      </button>

      <button onClick={() => setCount(count + 5)}>
        Increase by 5
      </button>
    </div>
  );
};

export default App;