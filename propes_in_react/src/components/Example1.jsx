import React from 'react'

function Example1({name, userName, student, skills}) {


  return (
    <div>
      <h2>This is Example1 Comp</h2>
      <h3>Name : {name}</h3>
      <h3>userName : {userName}</h3>
      <h3>student : {student.name}</h3>
      <h3>Email : {student.gmail}</h3>
      <h3>Age : {student.age}</h3>
      <h3>Skills : {skills.join(", ")}</h3>




    </div>
  )
}

export default Example1