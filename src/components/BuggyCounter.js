import React, { useState } from "react";

export default function BuggyCounter() {
  const [count, setCount] = useState(0);

  if (count === 3) {
    // This will trigger error boundary
    throw new Error("Crashed at 3!");
  }

  return (
    <div>
      <h3>🐞 Buggy Counter</h3>
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
    </div>
  );
}
