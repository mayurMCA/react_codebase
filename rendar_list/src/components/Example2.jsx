import React from 'react'

export default function Example2() {
 
  const arrays = ['Apple', 'Mango', 'Orange']

  return (
    <>
    <h2>This is Example 2</h2>
    <ul>
      {/* {
    arrays.map((arr, index) => (
      <li key={index}>
        {arr}
      </li>
    ))
      } */}

        {
        arrays.map((arr, index) => {
         return  <li key={index}>
            {arr}
          </li>
        })
      }
    </ul>
    </>
  )
}
