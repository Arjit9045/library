import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

function Books() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get(API_URL + 'api/books/allbooks');
        setBooks(res.data);
      } catch (err) {
        setError('Could not load books. Please make sure the backend server is running.');
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  return (
    <div className="container">
      <h2 className="section-title">All Books</h2>
      {loading && <p>Loading books...</p>}
      {error && <p className="error-text">{error}</p>}
      {!loading && !error && books.length === 0 && (
        <p>No books found. Add some books from the Admin Dashboard.</p>
      )}
      <div className="book-grid">
        {books.map((book) => (
          <div className="book-card" key={book._id}>
            <p className="book-title">{book.bookName}</p>
            <p className="book-author">By {book.author}</p>
            {book.publisher && <p className="book-author">{book.publisher}</p>}
            <span className={`badge ${book.bookCountAvailable > 0 ? 'badge-available' : 'badge-unavailable'}`}>
              {book.bookCountAvailable > 0 ? `Available (${book.bookCountAvailable})` : 'Not Available'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Books;
