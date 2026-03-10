import React from 'react';

const Dashboard = () => {
  return (
    <div className="dashboard">
      <div className="page-header">
        <h2>Dashboard</h2>
      </div>
      <div className="stats">
        <div className="stat-card">
          <h3>Total Products</h3>
          <p>150</p>
        </div>
        <div className="stat-card">
          <h3>Total Sales</h3>
          <p>$12,500</p>
        </div>
        <div className="stat-card">
          <h3>Low Stock Items</h3>
          <p>5</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;