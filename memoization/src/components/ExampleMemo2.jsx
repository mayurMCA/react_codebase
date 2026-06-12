import React, { useState } from 'react'
import ExampleMemo1 from './ExampleMemo1'
import Memo1 from './Memo1'

export default function ExampleMemo2() {
const [count, setCount] = useState(0)

  return (
    <div>
      <h2>Example Memo2 </h2>
     
     <Memo1 />

      <h3>Count: {count}</h3>

      <button onClick={() => setCount(count + 1)}>Click Me</button>
    </div>
  )
}
