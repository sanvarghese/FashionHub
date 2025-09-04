import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Layout from './components/Layout/Layout';
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';
import ProductList from './components/Product/ProductList';
import Profile from './components/Profile/Profile';
import './App.css';

function App() {
  const [authMode, setAuthMode] = useState('login');
  const { currentUser } = useAuth();

  const toggleAuthMode = () => {
    setAuthMode(prevMode => prevMode === 'login' ? 'signup' : 'login');
  };

  // Show loading state while auth is being determined
  if (currentUser === undefined) {
    return <div className="loading">Loading...</div>;
  }

  if (!currentUser) {
    return (
      <div className="App">
        {authMode === 'login' ?
          <Login toggleAuthMode={toggleAuthMode} /> :
          <Signup toggleAuthMode={toggleAuthMode} />
        }
      </div>
    );
  }

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;