import React, { useState, useEffect, useContext } from 'react';
import { useLocation, NavLink, useNavigate } from 'react-router-dom';
import { DataContext } from './contexts/DataContext';

const Header = ({ toggleSidebar }) => {
    const { userSettingsState, cryptoDataState, transactionDataState, cardDataState, currentUser, logout } = useContext(DataContext);
    const [isUserMenuOpen, setUserMenuOpen] = useState(false);
    const [isNotificationMenuOpen, setNotificationMenuOpen] = useState(false);
    const navigate = useNavigate();
    const [searchInput, setSearchInput] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [showSearchResults, setShowSearchResults] = useState(false);
    const location = useLocation();

    const handleSearch = (e) => {
        const query = e.target.value.toLowerCase();
        setSearchInput(query);

        if (query.length === 0) {
            setSearchResults([]);
            setShowSearchResults(false);
            return;
        }

        const results = [];

        // Search in crypto assets
        cryptoDataState.forEach(crypto => {
            if (crypto.asset.toLowerCase().includes(query) || crypto.ticker.toLowerCase().includes(query)) {
                results.push({ type: 'crypto', data: crypto, label: `${crypto.asset} (${crypto.ticker})` });
            }
        });

        // Search in cards
        cardDataState.forEach(card => {
            if (card.cardholderName.toLowerCase().includes(query) || card.cardNumber.includes(query)) {
                results.push({ type: 'card', data: card, label: `Card - ${card.cardholderName} ...${card.cardNumber.slice(-4)}` });
            }
        });

        // Search in transactions
        transactionDataState.forEach(tx => {
            if (tx.asset.toLowerCase().includes(query) || tx.id.toLowerCase().includes(query)) {
                results.push({ type: 'transaction', data: tx, label: `${tx.type} - ${tx.asset} (${tx.id})` });
            }
        });

        setSearchResults(results.slice(0, 8));
        setShowSearchResults(true);
    };

    const toggleUserMenu = () => {
        setUserMenuOpen(!isUserMenuOpen);
        setNotificationMenuOpen(false);
    }

    const toggleNotificationMenu = () => {
        setNotificationMenuOpen(!isNotificationMenuOpen);
        setUserMenuOpen(false);
    }

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (isUserMenuOpen && !event.target.closest('#user-menu-button')) {
                setUserMenuOpen(false);
            }
            if (isNotificationMenuOpen && !event.target.closest('#notification-bell')) {
                setNotificationMenuOpen(false);
            }
        }

        document.addEventListener('click', handleClickOutside);
        return () => {
            document.removeEventListener('click', handleClickOutside);
        };
    }, [isUserMenuOpen, isNotificationMenuOpen]);

    const pageMap = {
        '/dashboard': { title: 'Dashboard' },
        '/dashboard/crypto-assets': { title: 'Crypto Assets' },
        '/dashboard/cards': { title: 'Cards' },
        '/dashboard/withdrawals': { title: 'Withdrawals' },
        '/dashboard/transactions': { title: 'Transaction History' },
        '/dashboard/notifications': { title: 'Notifications' },
        '/dashboard/settings': { title: 'Settings' },
        '/dashboard/profile': { title: 'Profile' },
        '/dashboard/support': { title: 'Support' }
    };

    const getActivePage = () => {
        return pageMap[location.pathname] || { title: 'Dashboard' };
    }

    const getInitials = (name) => {
        if (!name) return '';
        return name.split(' ').map(n => n[0]).join('').toUpperCase();
    }

    const profileName = currentUser?.name || userSettingsState?.name;
    const profileEmail = currentUser?.email || userSettingsState?.email;

    const getNotificationCount = () => {
        const badge = document.getElementById('notification-badge');
        return badge ? parseInt(badge.textContent) || 0 : 0;
    }

    return (
        <header className="header" id="header">
            <div className="header-left">
                <button 
                    className="mobile-nav-toggle"
                    onClick={toggleSidebar}
                    title="Toggle Navigation"
                    aria-label="Toggle Navigation Menu"
                >
                    <i className="fas fa-bars"></i>
                </button>
                <h1 className="page-title" id="page-title">{getActivePage().title}</h1>
            </div>

            <div className="header-center" style={{position: 'relative'}}>
                <div className="search-bar-header">
                    <i className="fas fa-search search-icon-header"></i>
                    <input 
                        type="text" 
                        className="search-input-header" 
                        placeholder="Search crypto, cards, transactions..." 
                        value={searchInput}
                        onChange={handleSearch}
                        onFocus={() => searchInput.length > 0 && setShowSearchResults(true)}
                        onBlur={() => setTimeout(() => setShowSearchResults(false), 200)}
                    />
                    {showSearchResults && searchResults.length > 0 && (
                        <div style={{
                            position: 'absolute',
                            top: '100%',
                            left: 0,
                            right: 0,
                            backgroundColor: '#1e1e26',
                            border: '1px solid #333',
                            borderRadius: '0 0 8px 8px',
                            maxHeight: '300px',
                            overflowY: 'auto',
                            zIndex: 1000,
                            marginTop: '5px'
                        }}>
                            {searchResults.map((result, idx) => (
                                <div key={idx} style={{
                                    padding: '10px 15px',
                                    borderBottom: '1px solid #333',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    color: '#f0f0f5'
                                }} onMouseDown={() => {
                                    setSearchInput('');
                                    setShowSearchResults(false);
                                    alert(`Selected: ${result.label}`);
                                }}>
                                    <i className={`fas ${result.type === 'crypto' ? 'fa-coins' : result.type === 'card' ? 'fa-credit-card' : 'fa-exchange-alt'}`}></i>
                                    <span>{result.label}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className="header-right">
                <div className="header-divider"></div>
                
                <div className="header-icon notification-icon" id="notification-bell" style={{position: 'relative'}} onClick={toggleNotificationMenu} title="Notifications">
                    <i className="fas fa-bell"></i>
                    {getNotificationCount() > 0 && (
                        <span className="notification-badge" id="notification-badge">{getNotificationCount()}</span>
                    )}
                    
                    {/* Notification Dropdown */}
                    <div id="notification-dropdown" className={`header-dropdown notification-dropdown ${isNotificationMenuOpen ? 'open' : ''}`}>
                        <div className="dropdown-header">
                            <h3>Notifications</h3>
                            <button id="modal-mark-all-read-btn" className="dropdown-action-btn" title="Mark all as read">Mark all as read</button>
                        </div>
                        <div id="header-notification-list" className="dropdown-content">
                            {/* JS will render notifications here */}
                        </div>
                        <NavLink to="/dashboard/notifications" className="dropdown-footer">View All Notifications</NavLink>
                    </div>
                </div>

                {profileName && (
                    <div className="user-profile-menu" id="user-menu-button" style={{position: 'relative'}} onClick={toggleUserMenu}>
                        <div className="user-avatar" id="header-avatar" title={profileName}>
                            {getInitials(profileName)}
                        </div>
                        <span className="user-name-header" id="header-user-name">{profileName}</span>
                        <i className="fas fa-chevron-down chevron-icon"></i>
                        
                        {/* User Dropdown */}
                        <div id="user-dropdown" className={`header-dropdown user-dropdown ${isUserMenuOpen ? 'open' : ''}`}>
                            <div className="dropdown-header user-info">
                                <div className="dropdown-user-avatar">{getInitials(profileName)}</div>
                                <div className="dropdown-user-details">
                                    <div className="dropdown-user-name" id="dropdown-user-name">{profileName}</div>
                                    <div className="dropdown-user-email" id="dropdown-user-email">{profileEmail}</div>
                                </div>
                            </div>
                            <NavLink to="/dashboard/profile" className="dropdown-item">
                                <i className="fas fa-user"></i>
                                <span>Profile</span>
                            </NavLink>
                            <NavLink to="/dashboard/settings" className="dropdown-item">
                                <i className="fas fa-cog"></i>
                                <span>Settings</span>
                            </NavLink>
                            <NavLink to="/dashboard/support" className="dropdown-item">
                                <i className="fas fa-headset"></i>
                                <span>Support</span>
                            </NavLink>
                            <button
                                type="button"
                                className="dropdown-item logout-item"
                                onClick={() => {
                                    logout();
                                    navigate('/login');
                                }}
                            >
                                <i className="fas fa-sign-out-alt"></i>
                                <span>Logout</span>
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </header>
    )
}

export default Header;