import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function AddEmployee() {
  const [employee, setEmployee] = useState({ name: '', age: '', email: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:8080/employees', employee);
    navigate('/');
  };

  return (
    <div>
      <h2>Add Employee</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={employee.name} onChange={handleChange} required />
        <input name="age" placeholder="Age" value={employee.age} onChange={handleChange} required />
        <input name="email" placeholder="Email" value={employee.email} onChange={handleChange} required />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default AddEmployee;