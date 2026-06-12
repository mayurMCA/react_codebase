import React, { useState } from 'react'

function Example4() {

  const [car, setcar] = useState({
    brand: "Ford",
    model: 1996,
    color:"Black"
  })
  

  function handleChange() {
    setcar({
      ...car, color: "Super Red"
    })
  }

  return (
    <div>
      <h2>Thiis car {car.color}</h2>

      <button onClick={handleChange}> Change color</button>
    </div>
  )
}

export default Example4