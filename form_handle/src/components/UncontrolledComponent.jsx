import React, { useRef } from "react";

function UncontrolledComponent() {
  const inputRef = useRef(null)

  function handleSubmit() {
    let userName = document.getElementById("userName").value
    console.log(userName);

    // console.log(inputRef.current.value);
  }

  return (
    <>
      <h2>Uncontrolled Component Example</h2>

      <label>Name: </label>
      <input type="text"  id="userName" />

      <button onClick={handleSubmit}>Submit</button>
    </>
  );
}

export default UncontrolledComponent;
