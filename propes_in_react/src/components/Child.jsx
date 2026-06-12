import React from 'react'

export default function Child(props) {

console.log(props);

  return (
    <div>
      <h2>This is Child Comp</h2>
      <h3>Name : {props.name}</h3>
      <h3>userName : {props.userName}</h3>
      <h3>student : {props.student.name}</h3>
      <h3>Email : {props.student.gmail}</h3>
      <h3>Age : {props.student.age}</h3>
      <h3>Skills : {props.skills.join(", ")}</h3>

<hr />


    </div>
  )
}
