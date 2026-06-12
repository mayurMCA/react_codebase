import React, { useMemo, useState } from 'react'

export default function UseMemoComponent() {
  const [count, setCount] = useState(0)
  const [dark, setDark] = useState(false)


// const total = useMemo(() => {
//   console.log("Calculation Start...!");
//   let sum = 0
//   for (let i = 0; i < 10; i++) {
//     sum += count; 
//   }
//   return sum
  
// },[])

const total = () => {
  console.log("Calculation is start..!");
  let sum = 0;
  for (let i = 0; i < 1000; i++) {
    sum += count
    
  }

  return sum
  
}


  return (
    <div style={{
      backgroundColor: dark ? "#000" : "#fff",
      color: dark ? "#fff" : "#000",
      padding: "30px"

    }}>
      <h2>Count : {total}</h2>

      <button onClick={() => setCount(count + 1)}>Increment Num</button>
      <button onClick={() => setDark(!dark)}>Toggle Btn</button>

    </div>
  )
}
