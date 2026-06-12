import React, { useContext } from 'react'
import Example2 from './Example2'
import { userContext } from '../context/userContext'

export default function Example1() {

  const userData = useContext(userContext)
  // console.log(userData);
  

  return (
    <div>
      <h2>This is Example1</h2>

      <h3>Name : {userData.name}</h3>
      <h3>Eamil : {userData.email}</h3>
      <h3>Age : {userData.age}</h3>

      <button onClick={userData.handleClick}> Click me</button>

    </div>
  )
}
