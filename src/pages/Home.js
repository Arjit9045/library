import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <div className="hero">
        <h1>Welcome to the Library Management System</h1>
        <p>Browse books, manage members, and track transactions — all in one place.</p>
      </div>
      <div className="container">
        <div className="card">
          <h2 className="section-title">About</h2>
          <p>
            This Library Management System allows the librarian (Admin) to add and manage
            books, members, and borrow/return transactions. Members can sign in to view
            their profile, currently issued books, reserved books, and borrowing history.
          </p>
        </div>
        <div className="card">
          <h2 className="section-title">Get Started</h2>
          <p>
            Browse the <Link to="/books">full book catalog</Link> or{' '}
            <Link to="/signin">sign in</Link> to access your dashboard.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;
