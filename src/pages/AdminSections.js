import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

/* ---------------------------- Add Book ---------------------------- */
function AddBook({ user, categories, refreshCategories }) {
  const [form, setForm] = useState({
    bookName: '',
    alternateTitle: '',
    author: '',
    bookCountAvailable: '',
    language: '',
    publisher: '',
    categories: [],
  });
  const [newCategory, setNewCategory] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const toggleCategory = (id) => {
    setForm((prev) => {
      const exists = prev.categories.includes(id);
      return {
        ...prev,
        categories: exists
          ? prev.categories.filter((c) => c !== id)
          : [...prev.categories, id],
      };
    });
  };

  const addCategory = async () => {
    if (!newCategory.trim()) return;
    try {
      await axios.post(API_URL + 'api/categories/addcategory', { categoryName: newCategory });
      setNewCategory('');
      refreshCategories();
    } catch (err) {
      setError('Could not add category.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      await axios.post(API_URL + 'api/books/addbook', {
        ...form,
        bookCountAvailable: Number(form.bookCountAvailable),
        isAdmin: user.isAdmin,
      });
      setMessage('Book added successfully!');
      setForm({
        bookName: '',
        alternateTitle: '',
        author: '',
        bookCountAvailable: '',
        language: '',
        publisher: '',
        categories: [],
      });
    } catch (err) {
      setError('Could not add book.');
    }
  };

  return (
    <div className="card">
      <h2 className="section-title">Add Book</h2>
      {message && <p className="success-text">{message}</p>}
      {error && <p className="error-text">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Book Name</label>
            <input type="text" name="bookName" value={form.bookName} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Alternate Title</label>
            <input type="text" name="alternateTitle" value={form.alternateTitle} onChange={handleChange} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Author</label>
            <input type="text" name="author" value={form.author} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Publisher</label>
            <input type="text" name="publisher" value={form.publisher} onChange={handleChange} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Language</label>
            <input type="text" name="language" value={form.language} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Copies Available</label>
            <input type="number" name="bookCountAvailable" value={form.bookCountAvailable} onChange={handleChange} required min="0" />
          </div>
        </div>

        <div className="form-group">
          <label>Categories</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '10px' }}>
            {categories.map((c) => (
              <label key={c._id} style={{ display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 'normal' }}>
                <input
                  type="checkbox"
                  checked={form.categories.includes(c._id)}
                  onChange={() => toggleCategory(c._id)}
                  style={{ width: 'auto' }}
                />
                {c.categoryName}
              </label>
            ))}
          </div>
          <div className="form-row">
            <div className="form-group" style={{ flex: 2 }}>
              <input
                type="text"
                placeholder="New category name"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
              />
            </div>
            <button type="button" className="btn btn-secondary" onClick={addCategory}>Add Category</button>
          </div>
        </div>

        <button className="btn" type="submit">Add Book</button>
      </form>
    </div>
  );
}

/* ---------------------------- Add Member ---------------------------- */
function AddMember() {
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
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      await axios.post(API_URL + 'api/auth/register', { ...form, isAdmin: false });
      setMessage('Member added successfully!');
      setForm({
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
      });
    } catch (err) {
      setError('Could not add member. Email or ID may already be in use.');
    }
  };

  return (
    <div className="card">
      <h2 className="section-title">Add Member</h2>
      {message && <p className="success-text">{message}</p>}
      {error && <p className="error-text">{error}</p>}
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
            <label>Full Name</label>
            <input type="text" name="userFullName" value={form.userFullName} onChange={handleChange} required />
          </div>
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

        <button className="btn" type="submit">Add Member</button>
      </form>
    </div>
  );
}

/* ---------------------------- Get Members ---------------------------- */
function GetMembers() {
  const [members, setMembers] = useState([]);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const res = await axios.get(API_URL + 'api/users/allmembers');
        setMembers(res.data);
      } catch (err) {
        setError('Could not load members.');
      }
    };
    fetchMembers();
  }, []);

  const filtered = members.filter((m) =>
    m.userFullName.toLowerCase().includes(search.toLowerCase()) ||
    (m.admissionId || '').toLowerCase().includes(search.toLowerCase()) ||
    (m.employeeId || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="card">
      <h2 className="section-title">All Members</h2>
      {error && <p className="error-text">{error}</p>}
      <div className="form-group" style={{ maxWidth: '300px' }}>
        <input
          type="text"
          placeholder="Search by name or ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>ID</th>
            <th>Type</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Active Transactions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((m, i) => (
            <tr key={m._id}>
              <td>{i + 1}</td>
              <td>{m.userFullName}</td>
              <td>{m.userType === 'Student' ? m.admissionId : m.employeeId}</td>
              <td>{m.userType}</td>
              <td>{m.email}</td>
              <td>{m.mobileNumber}</td>
              <td>{m.activeTransactions?.length || 0}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------------------------- Add Transaction (Issue/Reserve) ---------------------------- */
function AddTransaction({ user }) {
  const [books, setBooks] = useState([]);
  const [members, setMembers] = useState([]);
  const [form, setForm] = useState({
    bookId: '',
    borrowerId: '',
    transactionType: 'Issued',
    fromDate: '',
    toDate: '',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [booksRes, membersRes] = await Promise.all([
          axios.get(API_URL + 'api/books/allbooks'),
          axios.get(API_URL + 'api/users/allmembers'),
        ]);
        setBooks(booksRes.data);
        setMembers(membersRes.data.filter((m) => !m.isAdmin));
      } catch (err) {
        setError('Could not load books/members.');
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    const book = books.find((b) => b._id === form.bookId);
    const member = members.find((m) => m._id === form.borrowerId);
    if (!book || !member) {
      setError('Please select both a book and a member.');
      return;
    }

    try {
      const res = await axios.post(API_URL + 'api/transactions/add-transaction', {
        bookId: book._id,
        borrowerId: member.userType === 'Student' ? member.admissionId : member.employeeId,
        bookName: book.bookName,
        borrowerName: member.userFullName,
        transactionType: form.transactionType,
        fromDate: form.fromDate,
        toDate: form.toDate,
        isAdmin: user.isAdmin,
      });

      /* Link this transaction to the member's active transactions */
      await axios.put(API_URL + 'api/users/' + res.data._id + '/move-to-activetransactions', {
        userId: member._id,
        isAdmin: user.isAdmin,
      });

      setMessage('Transaction added successfully!');
      setForm({ bookId: '', borrowerId: '', transactionType: 'Issued', fromDate: '', toDate: '' });
    } catch (err) {
      setError('Could not add transaction.');
    }
  };

  return (
    <div className="card">
      <h2 className="section-title">Add Transaction</h2>
      {message && <p className="success-text">{message}</p>}
      {error && <p className="error-text">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Book</label>
            <select name="bookId" value={form.bookId} onChange={handleChange} required>
              <option value="">-- Select Book --</option>
              {books.map((b) => (
                <option key={b._id} value={b._id}>{b.bookName} ({b.bookCountAvailable} available)</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Member</label>
            <select name="borrowerId" value={form.borrowerId} onChange={handleChange} required>
              <option value="">-- Select Member --</option>
              {members.map((m) => (
                <option key={m._id} value={m._id}>
                  {m.userFullName} ({m.userType === 'Student' ? m.admissionId : m.employeeId})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Transaction Type</label>
            <select name="transactionType" value={form.transactionType} onChange={handleChange}>
              <option value="Issued">Issue</option>
              <option value="Reserved">Reserve</option>
            </select>
          </div>
          <div className="form-group">
            <label>From Date</label>
            <input type="date" name="fromDate" value={form.fromDate} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>To Date</label>
            <input type="date" name="toDate" value={form.toDate} onChange={handleChange} required />
          </div>
        </div>

        <button className="btn" type="submit">Add Transaction</button>
      </form>
    </div>
  );
}

/* ---------------------------- Return Book ---------------------------- */
function ReturnBook({ user }) {
  const [members, setMembers] = useState([]);
  const [selectedMember, setSelectedMember] = useState('');
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const res = await axios.get(API_URL + 'api/users/allmembers');
        setMembers(res.data.filter((m) => !m.isAdmin));
      } catch (err) {
        setError('Could not load members.');
      }
    };
    fetchMembers();
  }, []);

  useEffect(() => {
    const member = members.find((m) => m._id === selectedMember);
    setTransactions(member ? member.activeTransactions.filter((t) => t.transactionType === 'Issued') : []);
  }, [selectedMember, members]);

  const handleReturn = async (transactionId) => {
    setError('');
    setMessage('');
    try {
      const today = new Date().toLocaleDateString('en-US');

      /* Mark transaction as returned */
      await axios.put(API_URL + 'api/transactions/update-transaction/' + transactionId, {
        isAdmin: user.isAdmin,
        returnDate: today,
        transactionStatus: 'Returned',
      });

      /* Move from active to previous transactions for the member */
      await axios.put(API_URL + 'api/users/' + transactionId + '/move-to-prevtransactions', {
        userId: selectedMember,
        isAdmin: user.isAdmin,
      });

      setMessage('Book marked as returned!');
      setTransactions((prev) => prev.filter((t) => t._id !== transactionId));
    } catch (err) {
      setError('Could not process return.');
    }
  };

  return (
    <div className="card">
      <h2 className="section-title">Return Book</h2>
      {error && <p className="error-text">{error}</p>}
      {message && <p className="success-text">{message}</p>}
      <div className="form-group" style={{ maxWidth: '400px' }}>
        <label>Select Member</label>
        <select value={selectedMember} onChange={(e) => setSelectedMember(e.target.value)}>
          <option value="">-- Select Member --</option>
          {members.map((m) => (
            <option key={m._id} value={m._id}>
              {m.userFullName} ({m.userType === 'Student' ? m.admissionId : m.employeeId})
            </option>
          ))}
        </select>
      </div>

      {selectedMember && (
        <table>
          <thead>
            <tr><th>#</th><th>Book Name</th><th>From</th><th>To</th><th>Action</th></tr>
          </thead>
          <tbody>
            {transactions.length === 0 && (
              <tr><td colSpan="5">No issued books for this member.</td></tr>
            )}
            {transactions.map((t, i) => (
              <tr key={t._id}>
                <td>{i + 1}</td>
                <td>{t.bookName}</td>
                <td>{t.fromDate}</td>
                <td>{t.toDate}</td>
                <td><button className="btn btn-secondary" onClick={() => handleReturn(t._id)}>Mark Returned</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export { AddBook, AddMember, GetMembers, AddTransaction, ReturnBook, API_URL };
