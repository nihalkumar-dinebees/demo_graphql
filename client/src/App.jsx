import React, { useState } from 'react';
import { gql } from '@apollo/client/core';
import { useMutation } from '@apollo/client/react';


const ADD_USER = gql`
  mutation AddUser($name: String!, $email: String!) {
    addUser(name: $name, email: $email) {
      name
      email
    }
  }
`;

function App() {
  const [form, setForm] = useState({ name: '', email: '' });
  const [addUser, { data, loading, error }] = useMutation(ADD_USER);

  const handleSubmit = (e) => {
    e.preventDefault();
    addUser({ variables: form });
    setForm({ name: '', email: '' });
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>GraphQL Form (React + Apollo)</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        /><br /><br />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        /><br /><br />
        <button type="submit" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit'}
        </button>
      </form>
      {error && <p style={{ color: 'red' }}>Error: {error.message}</p>}
      {data && <p style={{ color: 'green' }}>✅ User added successfully!</p>}
    </div>
  );
}

export default App;
