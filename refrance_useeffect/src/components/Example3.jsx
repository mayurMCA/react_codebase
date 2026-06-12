import React, { useEffect, useState } from 'react'

export default function Example3() {
  const [userData, setuserData] = useState([])

   async function fetchData() {
      let res = await fetch("https://jsonplaceholder.typicode.com/users")
      let data = await res.json();
      console.log(data); 
      setuserData(data)
    }

  useEffect(() => {
    fetchData()
  }, [])


  return (
    <>
    <ul>
     {
       userData.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))
     }
    </ul>
    </>
  )
}
