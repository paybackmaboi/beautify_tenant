// TenantDashboardPage component
import React from 'react';
import TenantDashboard from '../components/tenant/Dashboard';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';

const TenantDashboardPage = () => {
  return (
    <div className="tenant-dashboard-page">
      <Navbar />
      <div className="dashboard-layout">
        <Sidebar />
        <main>
          <TenantDashboard />
        </main>
      </div>
    </div>
  );
};

export default TenantDashboardPage;
