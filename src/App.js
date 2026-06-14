import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Books from './pages/Books';
import Signin from './pages/Signin';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import MemberDashboard from './pages/MemberDashboard';

function App() {
  const { user } = useContext(AuthContext);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<Books />} />
        <Route
          path="/signin"
          element={
            user
              ? <Navigate to={user.isAdmin ? "/admin" : "/member"} />
              : <Signin />
          }
        />
        <Route
          path="/register"
          element={user ? <Navigate to="/" /> : <Register />}
        />
        <Route
          path="/admin"
          element={
            user && user.isAdmin ? <AdminDashboard /> : <Navigate to="/" />
          }
        />
        <Route
          path="/member"
          element={
            user && !user.isAdmin ? <MemberDashboard /> : <Navigate to="/" />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
