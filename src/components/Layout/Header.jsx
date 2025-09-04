import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import '../../styles/Layout.css';

export default function Header() {
    const { currentUser, logout } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/');
        } catch (error) {
            console.error('Failed to log out', error);
        }
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className="header">
            <div className="logo">
                <Link to="/">
                    <img src="../assets/logo.png" alt="Logo" />
                </Link>
            </div>

            {/* Mobile menu button */}
            <button
                className="menu-toggle"
                onClick={toggleMenu}
                aria-label="Toggle menu"
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

            <nav className={isMenuOpen ? 'nav-open' : ''}>
                <ul>
                    <li><a href="#">Category</a></li>
                    <li><a href="#">Brand</a></li>
                    <li><a href="#">Contact</a></li>
                    <li><a href="#">FAQ's</a></li>
                </ul>
            </nav>

            <div className="user-profile">
                <Link to="/profile">
                    <img
                        src="../assets/user.png"
                        alt="Profile"
                    />
                    <div className="user-text">
                        <span className='message'>{'Good Morning'}</span>
                        <span className='user-name'>{currentUser?.displayName || currentUser?.email}</span>
                    </div>
                </Link>
            </div>
        </header>
    );
}