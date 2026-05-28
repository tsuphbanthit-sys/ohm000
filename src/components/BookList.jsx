import React from 'react';
import { booksData } from '../data/book';

function BookList() {
  return (
    <div className="book-list-container">
      <h2>📚 รายการหนังสือในร้าน ({booksData.length} เล่ม)</h2>
      <div className="book-grid">
        {booksData.map((book) => (
          <div key={book.id} className="book-card">
            <img src={book.image} alt={book.title} className="book-image" />
            <div className="book-details">
              <h3>{book.title}</h3>
              <p><strong>ผู้แต่ง:</strong> {book.author}</p>
              <p className="publish-date"><strong>วันที่เผยแพร่:</strong> {book.publishDate}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BookList;