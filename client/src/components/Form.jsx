import React, { useState } from "react";
import { useMutation, gql, useQuery } from "@apollo/client";

const ADD_USER = gql`
  mutation AddUser($name: String!, $email: String!) {
    addUser(name: $name, email: $email) {
      name
      email
    }
  }
`;

const GET_USERS = gql`
  query GetUsers {
    users {
      name
      email
    }
  }
`;

export default function Form() {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const { data, refetch } = useQuery(GET_USERS);
  const [addUser] = useMutation(ADD_USER);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addUser({ variables: formData });
    await refetch();
    setFormData({ name: "", email: "" });
  };

  return (
    <div className="p-4">
      <h2>Add User</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <button type="submit">Submit</button>
      </form>

      <h3>All Users</h3>
      <ul>
        {data?.users.map((user, idx) => (
          <li key={idx}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
