import { Routes, Route } from 'react-router-dom';
import React from 'react';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import Dashboard from './components/Dashboard';  // Create this as per previous example
import CVUpload from './components/CVUpload';  // As per previous
import Applications from './components/Applications';  // Create similarly for tracking
import PrivateRoute from './components/PrivateRoute';
import Navbar from './components/Navbar';  // We'll add this next

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        {/* <Route path="/login" element={<Login />} /> */}
        {/* <Route path="/register" element={<Register />} /> */}
        {/* <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} /> */}
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        {/* <Route path="/cv-upload" element={<PrivateRoute><CVUpload /></PrivateRoute>} /> */}
        {/* <Route path="/applications" element={<PrivateRoute><Applications /></PrivateRoute>} /> */}
        {/* Add more routes as needed, e.g., /cv-edit/:id */}
      </Routes>
    </div>
  );
}

export default App;