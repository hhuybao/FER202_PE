import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { BikeProvider } from './context/BikeContext';
import Layout from './components/Layout.jsx';
import Login from './components/Login.jsx';
import MotorbikeList from './pages/MotorbikeList.jsx';
import MotorbikeDetails from './pages/MotorbikeDetails.jsx';
import Cart from './pages/Cart.jsx';
import NotFound from './pages/NotFound.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  const [user, setUser] = useState(() => {
    // Load user from localStorage on init
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Save user to localStorage whenever it changes
  const handleSetUser = (userData) => {
    setUser(userData);
    if (userData) {
      localStorage.setItem('user', JSON.stringify(userData));
    } else {
      localStorage.removeItem('user');
    }
  };

  return (
    <BikeProvider>
      <Router>
        <div className="App">
          <Layout user={user} setUser={handleSetUser}>
            <Routes>
              <Route 
                path="/" 
                element={user ? <Navigate to="/motorbikes" /> : <Login setUser={handleSetUser} />} 
              />
              <Route 
                path="/motorbikes" 
                element={user ? <MotorbikeList /> : <Navigate to="/" />} 
              />
              <Route 
                path="/motorbikes/:id" 
                element={user ? <MotorbikeDetails /> : <Navigate to="/" />} 
              />
              <Route 
                path="/cart" 
                element={user ? <Cart /> : <Navigate to="/" />} 
              />
              <Route 
                path="/404" 
                element={user ? <NotFound /> : <Navigate to="/" />} 
              />
              <Route 
                path="*" 
                element={<Navigate to="/" />} 
              />
            </Routes>
          </Layout>
        </div>
      </Router>
    </BikeProvider>
  );
}

export default App;
