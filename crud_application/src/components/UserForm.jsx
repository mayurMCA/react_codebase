import React, { useEffect, useState } from "react";
import "../style/userForm.css";
import { IoMdArrowBack } from "react-icons/io";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export default function UserForm() {
  const [userForm, setuserForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    city: "",
    state: "",
    gender: "",
  });

  let nevigate = useNavigate();
  const { id } = useParams();
  console.log("id : ", id);

  function handleChange(e) {
    let { name, value } = e.target;
    setuserForm({ ...userForm, [name]: value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      let response;
      if (id) {
        response = await axios.put(
          `https://69ddd5f6410caa3d47ba0e1c.mockapi.io/users/${id}`,userForm
        );
        console.log(response.data);
        nevigate("/");
        alert("User has Updated")
      } else {
        response = await axios.post(
          "https://69ddd5f6410caa3d47ba0e1c.mockapi.io/users",
          userForm,
        );
        nevigate("/");
         alert("User Successfully Created")
      }
    } catch (error) {
      console.log(error.message);
    }
  }

  async function getById() {
    try {
      let response = await axios.get(
        `https://69ddd5f6410caa3d47ba0e1c.mockapi.io/users/${id}`,
      );
      console.log(response.data);
      setuserForm(response.data);
    } catch (error) {
      console.log(error.message);
    }
  }

  useEffect(() => {
    if (id) getById();
  }, [id]);

  return (
    <div className="form-card">
      <div className="form-title">
        <span className="form-title-icon" onClick={() => nevigate("/")}>
          <IoMdArrowBack />
        </span>
        Back
      </div>

      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="firstName">First Name</label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={userForm.firstName}
            onChange={handleChange}
            placeholder="e.g. Alice"
          />
        </div>

        <div className="form-group">
          <label htmlFor="lastName">Last Name</label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            placeholder="e.g. Johnson"
            value={userForm.lastName}
            onChange={handleChange}
          />
        </div>

        <div className="form-group full">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="e.g. alice@mail.com"
            value={userForm.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="city">City</label>
          <input
            type="text"
            id="city"
            name="city"
            placeholder="e.g. Austin"
            value={userForm.city}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="state">State</label>
          <input
            type="text"
            id="state"
            name="state"
            placeholder="e.g. Maharashtra"
            value={userForm.state}
            onChange={handleChange}
          />
        </div>

        <div className="form-group full">
          <label>Gender</label>

          <div className="gender-group">
            <div className="gender-opt">
              <input
                type="radio"
                id="male"
                name="gender"
                value="Male"
                checked={userForm.gender === "Male"}
                onChange={handleChange}
              />
              <label htmlFor="male">Male</label>
            </div>

            <div className="gender-opt">
              <input
                type="radio"
                id="female"
                name="gender"
                value="Female"
                checked={userForm.gender === "Female"}
                onChange={handleChange}
              />
              <label htmlFor="female">Female</label>
            </div>

            <div className="gender-opt">
              <input
                type="radio"
                id="other"
                name="gender"
                value="Other"
                checked={userForm.gender === "Other"}
                onChange={handleChange}
              />
              <label htmlFor="other">Other</label>
            </div>
          </div>
        </div>

        <div className="form-actions full">
          <button type="reset" className="btn-reset">
            Reset
          </button>
          <button type="submit" className="btn-submit">
            {id ? "Updata" : "Create"}
          </button>
        </div>
      </form>
    </div>
  );
}
