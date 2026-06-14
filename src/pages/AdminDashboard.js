import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { AddBook, AddMember, GetMembers, AddTransaction, ReturnBook, API_URL } from './AdminSections';

function AdminDashboard() {
  const { user } = useContext(AuthContext);
  const [active, setActive] = useState('addbook');
  const [categories, setCategories] = useState([]);

  const fetchCategories = async () => {
    try {
      const res = await axios.get(API_URL + 'api/categories/allcategories');
      setCategories(res.data);
    } catch (err) {
      console.log('Could not load categories');
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="dashboard">
      <div className="sidebar">
        <h3>Admin Panel</h3>
        <div className={`sidebar-link ${active === 'addbook' ? 'active' : ''}`} onClick={() => setActive('addbook')}>Add Book</div>
        <div className={`sidebar-link ${active === 'addtransaction' ? 'active' : ''}`} onClick={() => setActive('addtransaction')}>Add Transaction</div>
        <div className={`sidebar-link ${active === 'addmember' ? 'active' : ''}`} onClick={() => setActive('addmember')}>Add Member</div>
        <div className={`sidebar-link ${active === 'getmembers' ? 'active' : ''}`} onClick={() => setActive('getmembers')}>View Members</div>
        <div className={`sidebar-link ${active === 'return' ? 'active' : ''}`} onClick={() => setActive('return')}>Return Book</div>
      </div>

      <div className="dashboard-content">
        {active === 'addbook' && <AddBook user={user} categories={categories} refreshCategories={fetchCategories} />}
        {active === 'addtransaction' && <AddTransaction user={user} />}
        {active === 'addmember' && <AddMember />}
        {active === 'getmembers' && <GetMembers />}
        {active === 'return' && <ReturnBook user={user} />}
      </div>
    </div>
  );
}

export default AdminDashboard;
