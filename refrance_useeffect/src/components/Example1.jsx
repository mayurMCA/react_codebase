import React, { useRef } from "react";

export default function Example1() {
  const refInput = useRef(null);

  function handleSubmit() {
    refInput.current.select();
    refInput.current.style.color = "Red"
    refInput.current.style.backgroundColor = "yellow"
    console.log(refInput.current.value);
  }

  return (
    <>
      <h2>This is useRef Example</h2>

      <input type="text" ref={refInput} />

      <button onClick={handleSubmit}>Submit</button>
    </>
  );
}
