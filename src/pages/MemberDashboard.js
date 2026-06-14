import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const API_URL = process.env.REACT_APP_API_URL;

function MemberDashboard() {
  const { user } = useContext(AuthContext);
  const [active, setActive] = useState('profile');
  const [details, setDetails] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await axios.get(API_URL + 'api/users/getuser/' + user._id);
        setDetails(res.data);
      } catch (err) {
        setError('Could not load your details.');
      }
    };
    fetchDetails();
  }, [user]);

  const calcFine = (toDate) => {
    const today = Date.parse(new Date().toLocaleDateString('en-US'));
    const due = Date.parse(toDate);
    const daysLate = Math.floor((today - due) / 86400000);
    return daysLate <= 0 ? 0 : daysLate * 10;
  };

  return (
    <div className="dashboard">
      <div className="sidebar">
        <h3>My Dashboard</h3>
        <div className={`sidebar-link ${active === 'profile' ? 'active' : ''}`} onClick={() => setActive('profile')}>Profile</div>
        <div className={`sidebar-link ${active === 'issued' ? 'active' : ''}`} onClick={() => setActive('issued')}>Issued Books</div>
        <div className={`sidebar-link ${active === 'reserved' ? 'active' : ''}`} onClick={() => setActive('reserved')}>Reserved Books</div>
        <div className={`sidebar-link ${active === 'history' ? 'active' : ''}`} onClick={() => setActive('history')}>History</div>
      </div>

      <div className="dashboard-content">
        {error && <p className="error-text">{error}</p>}
        {!details && !error && <p>Loading...</p>}

        {details && active === 'profile' && (
          <div className="card">
            <h2 className="section-title">Profile</h2>
            <p><b>Name:</b> {details.userFullName}</p>
            <p><b>ID:</b> {details.userType === 'Student' ? details.admissionId : details.employeeId}</p>
            <p><b>Email:</b> {details.email}</p>
            <p><b>Mobile:</b> {details.mobileNumber}</p>
            <p><b>Age:</b> {details.age}</p>
            <p><b>Gender:</b> {details.gender}</p>
            <p><b>DOB:</b> {details.dob}</p>
            <p><b>Address:</b> {details.address}</p>
            <p><b>Points:</b> {details.points}</p>
          </div>
        )}

        {details && active === 'issued' && (
          <div className="card">
            <h2 className="section-title">Issued Books</h2>
            <table>
              <thead>
                <tr><th>#</th><th>Book Name</th><th>From</th><th>To</th><th>Fine (₹)</th></tr>
              </thead>
              <tbody>
                {details.activeTransactions
                  ?.filter((t) => t.transactionType === 'Issued')
                  .map((t, i) => (
                    <tr key={t._id}>
                      <td>{i + 1}</td>
                      <td>{t.bookName}</td>
                      <td>{t.fromDate}</td>
                      <td>{t.toDate}</td>
                      <td>{calcFine(t.toDate)}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}

        {details && active === 'reserved' && (
          <div className="card">
            <h2 className="section-title">Reserved Books</h2>
            <table>
              <thead>
                <tr><th>#</th><th>Book Name</th><th>From</th><th>To</th></tr>
              </thead>
              <tbody>
                {details.activeTransactions
                  ?.filter((t) => t.transactionType === 'Reserved')
                  .map((t, i) => (
                    <tr key={t._id}>
                      <td>{i + 1}</td>
                      <td>{t.bookName}</td>
                      <td>{t.fromDate}</td>
                      <td>{t.toDate}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}

        {details && active === 'history' && (
          <div className="card">
            <h2 className="section-title">History</h2>
            <table>
              <thead>
                <tr><th>#</th><th>Book Name</th><th>From</th><th>To</th><th>Return Date</th></tr>
              </thead>
              <tbody>
                {details.prevTransactions?.map((t, i) => (
                  <tr key={t._id}>
                    <td>{i + 1}</td>
                    <td>{t.bookName}</td>
                    <td>{t.fromDate}</td>
                    <td>{t.toDate}</td>
                    <td>{t.returnDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default MemberDashboard;
