import React from "react";

function Progress(props) {
  return (
    <div
      style={{ width: `${props.value}%` }}
      className={`h-full ${
        props.type === "green" ? "bg-green-600" : "bg-red-600"
      } rounded-full`}
    ></div>
  );
}

export default Progress;
