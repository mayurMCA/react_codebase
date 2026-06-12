import React from 'react'

function ExampleMemo1() {

  console.log("Component Is Mount...!");
  

  return (
    <div>ExampleMemo1</div>
  )
}


export default React.memo(ExampleMemo1)


