import React, { useContext } from "react";
import { infoContext } from "../context/userContext";

export default function Example3() {
  const infoData = useContext(infoContext);

  console.log("infoData: ", infoData);

  return (
    <div>
      <h2>Name: {infoData.student.name}</h2>
      <h2>Email: {infoData.student.email}</h2>
      <h2>Age: {infoData.student.age}</h2>
      <ul>
        {infoData.skills.map((skill, index) => {
          return <li key={index}>{skill}</li>;
        })}
      </ul>
    </div>
  );
}
