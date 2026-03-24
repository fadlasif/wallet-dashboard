import React, { useState } from 'react';
import './Navbar.css';

const NAV_LINKS = ['Home', 'Customers', 'Settings'];

export default function Navbar() {
  const [active, setActive] = useState('Home');
  const [search, setSearch] = useState('');
  return (
    <header className="navbar">
      <div className="navbar__brand">
        <div className="navbar__avatar">FA</div>
        <span className="navbar__name">Fadl Asif</span>
        <svg className="navbar__chevron" viewBox="0 0 16 16" fill="none">
          <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <nav className="navbar__links">
        {NAV_LINKS.map(link => (
          <button
            key={link}
            className={`navbar__link ${active === link ? 'navbar__link--active' : ''}`}
            onClick={() => setActive(link)}
          >
            {link}
          </button>
        ))}
      </nav>
      <div className="navbar__search">
        <svg className="navbar__search-icon" viewBox="0 0 20 20" fill="none">
          <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M13 13l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <input
          type="text"
          placeholder="Search"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="navbar__search-input"
        />
      </div>
    </header>
  );
}