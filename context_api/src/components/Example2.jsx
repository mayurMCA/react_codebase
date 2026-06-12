import React, { useContext } from 'react'
import Example3 from './Example3'
import { userContext } from '../context/userContext';

export default function Example2() {
   const userData = useContext(userContext)
    // console.log("Example2: ", userData);
  return (
    <div>
     
    </div>
  )
}
