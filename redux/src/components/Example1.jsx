import React from "react";
import { useSelector } from "react-redux";

export default function Example1() {
  const count = useSelector((state) => state.counter.value);

  return (
    <div>
      Example1
      <br />
      <h2>Count : {count}</h2>
    </div>
  );
}
