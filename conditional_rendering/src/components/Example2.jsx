import React, { useState } from 'react'

export default function Example2() {
const [isActive, setisActive] = useState(true)

function handleChange() {
  setisActive((change) => !change)
}


  return (
    <>

    <button onClick={handleChange}>{isActive ? "Logout" : "Login"}</button>

    <div>
      {isActive && <p>welcome User...!</p> || <p>Please Logged In..!</p>}
      </div>
    </>
  )
}
