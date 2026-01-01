// LandlordDashboardPage component
import React from 'react';
import LandlordDashboard from '../components/landlord/Dashboard';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';

const LandlordDashboardPage = () => {
  return (
    <div className="landlord-dashboard-page">
      <Navbar />
      <div className="dashboard-layout">
        <Sidebar />
        <main>
          <LandlordDashboard />
        </main>
      </div>
    </div>
  );
};

export default LandlordDashboardPage;
