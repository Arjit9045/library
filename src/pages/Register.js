import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    userType: 'Student',
    userFullName: '',
    admissionId: '',
    employeeId: '',
    age: '',
    dob: '',
    gender: 'Male',
    address: '',
    mobileNumber: '',
    email: '',
    password: '',
    isAdmin: false,
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await axios.post(API_URL + 'api/auth/register', form);
      setSuccess('Registration successful! You can now sign in.');
      setTimeout(() => navigate('/signin'), 1200);
    } catch (err) {
      setError('Registration failed. Please check the details and try again.');
    }
  };

  return (
    <div className="container" style={{ maxWidth: '550px' }}>
      <div className="card">
        <h2 className="section-title">Register</h2>
        {error && <p className="error-text">{error}</p>}
        {success && <p className="success-text">{success}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>User Type</label>
              <select name="userType" value={form.userType} onChange={handleChange}>
                <option value="Student">Student</option>
                <option value="Staff">Staff</option>
              </select>
            </div>
            <div className="form-group">
              <label>
                <input
                  type="checkbox"
                  name="isAdmin"
                  checked={form.isAdmin}
                  onChange={handleChange}
                  style={{ marginRight: '8px', width: 'auto' }}
                />
                Register as Admin (Librarian)
              </label>
            </div>
          </div>

          <div className="form-group">
            <label>Full Name</label>
            <input type="text" name="userFullName" value={form.userFullName} onChange={handleChange} required />
          </div>

          <div className="form-row">
            {form.userType === 'Student' ? (
              <div className="form-group">
                <label>Admission ID</label>
                <input type="text" name="admissionId" value={form.admissionId} onChange={handleChange} required />
              </div>
            ) : (
              <div className="form-group">
                <label>Employee ID</label>
                <input type="text" name="employeeId" value={form.employeeId} onChange={handleChange} required />
              </div>
            )}
            <div className="form-group">
              <label>Mobile Number</label>
              <input type="number" name="mobileNumber" value={form.mobileNumber} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Age</label>
              <input type="number" name="age" value={form.age} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Gender</label>
              <select name="gender" value={form.gender} onChange={handleChange}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Date of Birth</label>
              <input type="date" name="dob" value={form.dob} onChange={handleChange} />
            </div>
          </div>

          <div className="form-group">
            <label>Address</label>
            <input type="text" name="address" value={form.address} onChange={handleChange} />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" name="password" value={form.password} onChange={handleChange} minLength={6} required />
            </div>
          </div>

          <button className="btn" type="submit" style={{ width: '100%' }}>Register</button>
        </form>
        <p style={{ marginTop: '10px' }}>
          Already have an account? <Link to="/signin">Sign In</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
