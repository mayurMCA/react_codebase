import React from "react";

export default function Example1() {
  let name = "Mayur";

  let student = {
    name: "Siddhu",
    role: "Admin",
    age: 25,
    isActive: false,
  };

  return (
    <div>
      <h2>This is my Name: {name}</h2>
      <h3>Name: {student.name}</h3>
      <h3>Role: {student.role}</h3>
      <h3>Age: {student.age}</h3>
      <h4>IsActive: {student.isActive ? "Prasent" : "Not Prasent"}</h4>
    </div>
  );
}
