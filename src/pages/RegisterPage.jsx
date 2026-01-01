// RegisterPage component
import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import RegisterForm from '../components/auth/RegisterForm';
import RoleSelector from '../components/auth/RoleSelector';

const RegisterPage = () => {
  return (
    <div className="register-page">
      <Navbar />
      <main className="auth-container">
        <RoleSelector />
        <RegisterForm />
      </main>
      <Footer />
    </div>
  );
};

export default RegisterPage;
