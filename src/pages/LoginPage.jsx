// LoginPage component
import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import LoginForm from '../components/auth/LoginForm';

const LoginPage = () => {
  return (
    <div className="login-page">
      <Navbar />
      <main className="auth-container">
        <LoginForm />
      </main>
      <Footer />
    </div>
  );
};

export default LoginPage;
