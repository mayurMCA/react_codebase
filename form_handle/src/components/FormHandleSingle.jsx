import React, { useState } from "react";

export default function FormHandleSingle() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    gender: "",
  });

  function handlechange(e) {  
    let { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log(formData);
  }

  return (
    <>
      <h2>FormHandleSingle component Example</h2>

      <form onSubmit={handleSubmit}>
        <label>FirstName: </label>
        <input
          type="text"
          name="firstName"
          value={formData.firstname}
          onChange={handlechange}
        />

        <br />
        <br />
        <label>LastName: </label>
        <input
          type="text"
          name="lastName"
          value={formData.lastName}
          onChange={handlechange}
        />
        <br />
        <br />

        <label>Eamil: </label>
        <input
          type="text"
          name="email"
          value={formData.email}
          onChange={handlechange}
        />
        <br />
        <br />

        <select
          name="gender"
          value={formData.gender}
          onChange={handlechange}
        >
          <option value="">Not Select</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>

        <br />
        <br />
        <button type="submit">Submit</button>
      </form>
    </>
  );
}
