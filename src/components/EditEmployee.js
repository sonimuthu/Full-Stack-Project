import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

function EditEmployee() {
  const { id } = useParams();
  const [employee, setEmployee] = useState({ name: '', age: '', email: '' });
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:8080/employees/${id}`).then(res => setEmployee(res.data));
  }, [id]);

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.put(`http://localhost:8080/employees/${id}`, employee);
    navigate('/');
  };

  return (
    <div>
      <h2>Edit Employee</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={employee.name} onChange={handleChange} required />
        <input name="age" placeholder="Age" value={employee.age} onChange={handleChange} required />
        <input name="email" placeholder="Email" value={employee.email} onChange={handleChange} required />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default EditEmployee;