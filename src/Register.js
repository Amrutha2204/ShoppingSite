import React, { useState } from 'react';
import axios from 'axios';
import './Register.css';

function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      // Register user
      const res = await axios.post('http://localhost:5000/api/register', form);

      setMessage(res.data.message || 'Registered successfully!');
      setError('');
      setForm({ name: '', email: '', password: '' });

      // ✅ Log activity only after successful registration
      await axios.post('http://localhost:5000/api/activity', {
        user_id: res.data.userId, // backend should return userId
        action: 'register',
        details: `Email: ${form.email}`
      });

    } catch (err) {
      console.log('Error received from server:', err.response?.data);
      const errorMsg = err.response?.data?.error || 'Registration failed';
      setError(errorMsg);
      setMessage('');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: 'auto', padding: '1rem' }}>
      <h2>Register</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {message && <p style={{ color: 'green' }}>{message}</p>}
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        /><br /><br />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        /><br /><br />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        /><br /><br />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;
