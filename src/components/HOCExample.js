import React from "react";

// Higher Order Component (HOC) adds behavior to component
function withLogger(WrappedComponent) {
  return function(props) {
    console.log("Props received:", props);
    return <WrappedComponent {...props} />;
  };
}

const Hello = ({ name }) => <p>Hello {name}</p>;
const HelloWithLogger = withLogger(Hello);

export default function HOCExample() {
  return (
    <div>
      <h2>📦 Higher Order Component</h2>
      <HelloWithLogger name="React Dev" />
    </div>
  );
}
