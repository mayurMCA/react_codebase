import React, { useEffect, useState } from "react";
import "../style/userList.css";
import { MdOutlineEdit } from "react-icons/md";
import { FaRegTrashAlt } from "react-icons/fa";
import { IoMdAdd } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function UserList() {
  const [users, setUsers] = useState([]);
  let nevigate = useNavigate();

  useEffect(() => {
    getUsers();
  }, []);

  async function getUsers() {
    let res = await axios.get(
      "https://69ddd5f6410caa3d47ba0e1c.mockapi.io/users",
    );
    console.log(res.data);
    setUsers(res.data);
  }

  async function userDelete(id) {
    let res = await axios.delete(`https://69ddd5f6410caa3d47ba0e1c.mockapi.io/users/${id}`)
    alert("user Delete SuccessFully..!")
    getUsers()
  }

  return (
    <div className="tbl-wrap">
      <div className="tbl-header">
        <h2 className="tbl-title">User Directory</h2>
        <button className="tbl-badge" onClick={() => nevigate("user-form")}>
          <IoMdAdd /> Add User
        </button>
      </div>

      <div className="tbl-container">
        <table className="user-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>City</th>
              <th>State</th>
              <th>Gender</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>
                  <span className="badge-id">{user.id}</span>
                </td>

                <td>{user.firstName}</td>
                <td>{user.lastName}</td>

                <td className="td-email">
                  {user.email}
                </td>

                <td>{user.city}</td>
                <td>{user.state}</td>

                <td>
                  <span
                    className={`badge-gender ${user.gender.toLowerCase()}`}
                  >
                    {user.gender}
                  </span>
                </td>

                <td>
                  <div className="action-wrap">
                    <button className="btn-edit" onClick={() => nevigate(`user-form/${user.id}`)}>
                      <MdOutlineEdit /> Edit
                    </button>

                    <button className="btn-del" onClick={() => userDelete(user.id)}>
                      <FaRegTrashAlt /> Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}
