import React, { useState } from "react";

function Example3() {
  const [student, setstudent] = useState({
    name: "Mayur",
    email: "mayur@gmail.com",
  });

  return (
    <div>
      <h2>Name: {student.name}</h2>
      <h2>Eamil: {student.email}</h2>
    </div>
  );
}

export default Example3;
