import React, { useRef, useState } from "react";

export default function ControlledUncontrolled() {
  const [value, setValue] = useState(""); // Controlled
  const inputRef = useRef(); // Uncontrolled

  const handleSubmit = () => {
    alert("Uncontrolled input value: " + inputRef.current.value);
  };

  return (
    <div>
      <h2>🎛 Controlled vs Uncontrolled</h2>

      {/* Controlled */}
      <input value={value} onChange={e => setValue(e.target.value)} placeholder="Controlled input" />
      <p>Controlled value: {value}</p>

      {/* Uncontrolled */}
      <input ref={inputRef} placeholder="Uncontrolled input" />
      <button onClick={handleSubmit}>Submit Uncontrolled</button>
    </div>
  );
}
