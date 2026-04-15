import React, { useState } from 'react';

const Header = ({ activeSection }) => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <header class="main-header">
      <h2 id="main-header-title" class="main-header-title">{activeSection}</h2>
      <div class="main-header-actions">
        <div class="search-bar">
          <i class="fas fa-search"></i>
          <input
            type="text"
            placeholder="Search anything..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div class="notification-bell">
          <i class="fas fa-bell"></i>
          <div class="dot"></div>
        </div>
        <div class="admin-profile">
          <img src="https://placehold.co/100x100/1e1e26/f0f0f5?text=A" alt="Admin Avatar" />
          <div>
            <div class="admin-profile-name">Admin User</div>
            <div class="admin-profile-role">Super Administrator</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;