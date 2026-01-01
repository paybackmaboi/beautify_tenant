// Hero component
import React from 'react';
import Button from '../common/Button';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Find Your Perfect Tenant</h1>
        <p>Connect with reliable tenants and landlords effortlessly</p>
        <Button variant="primary" size="large">
          Get Started
        </Button>
      </div>
    </section>
  );
};

export default Hero;
