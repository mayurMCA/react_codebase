import React, { useState } from "react";

export default function ControlledComponent() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit() {
    let formData = {
      name,
      email,
    };

    console.log(formData);
  }

  return (
    <>
      <h2>Controlled Component Example</h2>
      <label>Name: </label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />
      <label>Email: </label>
      <input
        type="text"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />
      <br />
      <button onClick={handleSubmit}>Submit</button>
    </>
  );
}
