import React, { useState } from "react";
import ReactDOM from "react-dom";

export default function ModalPortal() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <h2>🌀 Portals</h2>
      <button onClick={() => setShow(true)}>Show Modal</button>
      {show &&
        ReactDOM.createPortal(
          <div style={{ position: "fixed", top: "20%", left: "30%", background: "white", padding: "20px", border: "1px solid black" }}>
            <p>This is rendered outside root via Portal!</p>
            <button onClick={() => setShow(false)}>Close</button>
          </div>,
          document.body // rendered outside root div
        )}
    </div>
  );
}
