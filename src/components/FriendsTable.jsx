import React, { useState } from "react";
import "./FriendsTable.css";

function FriendsTable() {
  const [friends, setFriends] = useState([
    {
      id: 1,
      name: "Harish",
      age: 26,
      role: "Python Developer",
      city: "Hyderabad",
    },
    {
      id: 2,
      name: "Priya",
      age: 21,
      role: "Data Engineer",
      city: "Chennai",
    },
    {
      id: 3,
      name: "Arjun",
      age: 23,
      role: "FrontEnd Developer",
      city: "Bangalore",
    },
    {
      id: 4,
      name: "Sneha",
      age: 20,
      role: "Data Analyst",
      city: "Mumbai",
    },
  ]);

  // Delete Function
  const deleteFriend = (id) => {
    const updatedFriends = friends.filter(
      (friend) => friend.id !== id
    );

    setFriends(updatedFriends);
  };

  return (
    <div className="container">
      <h2>Friends Details</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>City</th>
            <th>Role</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {friends.map((friend) => (
            <tr key={friend.id}>
              <td>{friend.id}</td>
              <td>{friend.name}</td>
              <td>{friend.age}</td>
              <td>{friend.city}</td>
              <td>{friend.role}</td>

              <td>
                <button
                  onClick={() => deleteFriend(friend.id)}
                  className="delete-btn"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default FriendsTable;