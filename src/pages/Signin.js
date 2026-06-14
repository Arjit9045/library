import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const API_URL = process.env.REACT_APP_API_URL;

function Signin() {
  const [isStudent, setIsStudent] = useState(true);
  const [admissionId, setAdmissionId] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const credentials = isStudent ? { admissionId, password } : { employeeId, password };
    try {
      const res = await axios.post(API_URL + 'api/auth/signin', credentials);
      login(res.data);
      navigate(res.data.isAdmin ? '/admin' : '/member');
    } catch (err) {
      setError('Invalid login details. Please check your ID and password.');
    }
  };

  return (
    <div className="container" style={{ maxWidth: '450px' }}>
      <div className="card">
        <h2 className="section-title">Sign In</h2>

        <div className="form-group">
          <label>
            <input
              type="checkbox"
              checked={!isStudent}
              onChange={() => setIsStudent(!isStudent)}
              style={{ marginRight: '8px', width: 'auto' }}
            />
            I am a Staff Member (Employee)
          </label>
        </div>

        {error && <p className="error-text">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{isStudent ? 'Admission ID' : 'Employee ID'}</label>
            <input
              type="text"
              placeholder={isStudent ? 'Enter Admission ID' : 'Enter Employee ID'}
              value={isStudent ? admissionId : employeeId}
              onChange={(e) =>
                isStudent ? setAdmissionId(e.target.value) : setEmployeeId(e.target.value)
              }
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              required
            />
          </div>
          <button className="btn" type="submit" style={{ width: '100%' }}>Log In</button>
        </form>
      </div>
    </div>
  );
}

export default Signin;
