import React from 'react';
import ShopInfo from './components/ShopInfo';
import BookList from './components/BookList';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>ระบบจัดการร้านเช่าหนังสือ (Book Rentals)</h1>
      </header>
      <main>
        <ShopInfo />
        <BookList />
      </main>
    </div>
  );
}

export default App;