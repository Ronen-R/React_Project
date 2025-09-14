import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className='container-fluid py-3' style={{ background: 'yellow' }}>
      <div className='container d-flex justify-content-between align-items-center'>
        <div className='logo'>
          <h3 className='mb-0'>Vod Movies</h3>
        </div>
        <nav>
          <ul className='list-inline d-flex mb-0'>
            <li className='list-inline-item px-2'><Link to="/">Home</Link></li>
            <li className='list-inline-item px-2'><Link to="/about">About</Link></li>
            <li className='list-inline-item px-2'><Link to="/movies">Movies</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

