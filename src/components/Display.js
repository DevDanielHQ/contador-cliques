import React from "react";

function Display({ valor }) {
  return (
    <h2 style={{ margin: "20px", fontSize: "2rem" }}>
      Contador: {valor}
    </h2>
  );
}

export default Display;
