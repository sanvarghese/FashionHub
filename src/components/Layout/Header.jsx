import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import '../../styles/Layout.css';

export default function Header() {
    const { currentUser, logout } = useAuth();

    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/');
        } catch (error) {
            console.error('Failed to log out', error);
        }
    };

    return (
        <header className="header">
            <div className="logo">
                <Link to="/">
                    <img
                        src="../assets/logo.png" alt="Profile"
                    />
                </Link>
            </div>
            <nav>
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