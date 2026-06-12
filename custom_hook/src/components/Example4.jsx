import axios from "axios";
import React, { useEffect, useState } from "react";

function Example4() {
  const [userData, setuserData] = useState([]);

  //  async function fetchData() {
  //     let res = await fetch("https://jsonplaceholder.typicode.com/users")
  //     let data = await res.json()
  //     console.log(data);
  //     setuserData(data);
  //   }

  async function getUsers() {
    try {
      let res = await axios.get("https://jsonplaceholder.typicode.com/users");
      console.log(res.data);
      setuserData(res.data);
    } catch (error) {
      console.log(error.message);
    }
  }

  useEffect(() => {
    // fetchData()
    getUsers() 
  }, []);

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

export default Example4;
