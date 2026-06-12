import React, { useCallback, useState } from 'react'
import ExampleMemo1 from './ExampleMemo1'

export default function UseCallbackComponent() {
 const [count, setCount] = useState(0)


 const handelCount = useCallback(() => {
  console.log("This is useCallback Component"); 
 }, [])
 
   return (
     <div>
       <h2>Example UseCallbackComponent </h2>
       <ExampleMemo1 handleClick = {handelCount} />
      {/* {handelCount()} */}
       <h3>Count: {count}</h3>
 
       <button onClick={() => setCount(count + 1)}>Click Me</button>
     </div>
   )
}
