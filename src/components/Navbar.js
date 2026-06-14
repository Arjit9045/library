import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="navbar">
      <Link to="/" className="logo">📚 LIBRARY</Link>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/books">Books</Link></li>
        {!user && <li><Link to="/signin">Sign In</Link></li>}
        {!user && <li><Link to="/register">Register</Link></li>}
        {user && user.isAdmin && <li><Link to="/admin">Admin Dashboard</Link></li>}
        {user && !user.isAdmin && <li><Link to="/member">My Dashboard</Link></li>}
        {user && <li onClick={handleLogout} style={{ cursor: 'pointer' }}>Logout</li>}
      </ul>
    </div>
  );
}

export default Navbar;
