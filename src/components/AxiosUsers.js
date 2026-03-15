import React, { useEffect, useState } from "react";
import axios from "axios";

function AxiosUsers() {

  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("/data/users.json")
      .then((response) => {
        setUsers(response.data);
      });
  }, []);

  return (
    <div>
      <h2>Users using Axios</h2>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default AxiosUsers;