import React from 'react'

function Memo1() {

  console.log("Component is Memoooo!!!");
  
  return (
    <div>
         <h1>Hiii</h1>
    </div>
  )
}
export default React.memo(Memo1)



