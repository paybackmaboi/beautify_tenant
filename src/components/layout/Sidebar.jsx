// Sidebar component
import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        <Link to="/dashboard" className="sidebar-link">
          Dashboard
        </Link>
        <Link to="/applications" className="sidebar-link">
          Applications
        </Link>
        <Link to="/profile" className="sidebar-link">
          Profile
        </Link>
      </nav>
    </aside>
  );
};

export default Sidebar;
