import React, { useState, useMemo, useCallback } from "react";

// Expensive calculation function
const slowSquare = (n) => {
  console.log("Calculating...");
  for (let i = 0; i < 1e7; i++) {} // slow loop
  return n * n;
};

// Memoized child
const Child = React.memo(({ onClick }) => {
  console.log("Child rendered");
  return <button onClick={onClick}>Click me (memoized child)</button>;
});

export default function PerformanceDemo() {
  const [num, setNum] = useState(5);
  const [count, setCount] = useState(0);

  // useMemo → avoid recalculating expensive values
  const squared = useMemo(() => slowSquare(num), [num]);

  // useCallback → memoize function
  const handleClick = useCallback(() => setCount(c => c + 1), []);

  return (
    <div>
      <h2>⚡ Performance Optimizations</h2>
      <p>Square of {num}: {squared}</p>
      <input type="number" value={num} onChange={e => setNum(Number(e.target.value))} />

      <p>Count: {count}</p>
      <Child onClick={handleClick} />
    </div>
  );
}
