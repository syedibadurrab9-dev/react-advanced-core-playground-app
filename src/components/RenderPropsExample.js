import React from "react";

// Render Props pattern → pass function as prop
function DataProvider({ render }) {
  const data = "📊 some shared data";
  return render(data);
}

export default function RenderPropsExample() {
  return (
    <div>
      <h2>🔄 Render Props Pattern</h2>
      <DataProvider render={(data) => <p>Got: {data}</p>} />
    </div>
  );
}
