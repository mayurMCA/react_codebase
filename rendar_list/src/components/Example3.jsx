import React from "react";
import userimg from "../assets/hero.png"

function Example3() {
  const students = [
    {
      id: 1,
      name: "Mayur",
      email: "mayur@gmail.com",
      age: 25,
      isActive: true,
      skills: ["HTML", "CSS", "JavaScript"],
    },
    {
      id: 2,
      name: "Rahul",
      email: "rahul@gmail.com",
      age: 27,
      isActive: false,
      skills: ["Python", "LLM", "AI"],
    },
    {
      id: 3,
      name: "John",
      email: "john@gmail.com",
      age: 30,
      isActive: true,
      skills: ["NodeJs", "Express", "MongoDB", "MySQL"],
    },
  ];

  return (
    <>
      <h2>This is Student Info</h2>

      <img src={userimg} alt="" />


      {students.map((std) => (
        <div key={std.id}>
          <h3>StudentId: {std.id}</h3>

          <h5>Name: {std.name}</h5>
          <h5>Eamil: {std.email}</h5>
          <h5>Age: {std.age}</h5>
          <h5>IsActive: {std.isActive ? "Prasent" : "Absent"}</h5>
          <ul>
            {std.skills.map((skill, index) => (
              <li key={index}>
                {skill}
                </li>
            ))}
          </ul>
          <hr />
        </div>
      ))}
    </>
  );
}

export default Example3;
