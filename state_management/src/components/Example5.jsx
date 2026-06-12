import React from 'react'

function Example5() {

  const {name, email} = {
    name:"Mayur",
    email: "mayur@gmail.com"
  }

  // const {name, email} = student

  return (
    <div>Example5
      <h2>{name}</h2>
      <h2>{email}</h2>

    </div>
  )
}

export default Example5