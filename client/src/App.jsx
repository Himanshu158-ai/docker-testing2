import React, { useEffect } from 'react'
import axios from "axios"
import { useState } from 'react';

const App = () => {
  const [users, setusers] = useState([]);
  useEffect(() => {
    getUsers();
  }, []);

  const getUsers = async () => {
    try {
      const res = await axios.get("http://localhost:3000/users");
      console.log(res.data);
      setusers(res.data);
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <>
      <div>App from Docker-compose and it is working now.</div>
      <div>
        {users?.map((item) => (
          <div key={item.id}>{item.name}</div>
        ))}
      </div>
    </>
  )
}

export default App