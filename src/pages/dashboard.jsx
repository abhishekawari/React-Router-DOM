function Dashboard() {
  return (
    <div className="dashboard-container">
      <h1>Welcome to Dashboard</h1>
      <p>Manage your account and explore features.</p>

      <div className="dashboard-cards">

        <div className="dashboard-card">
          <h2>01</h2>
          <h3>Profile</h3>
          <p>View your personal information.</p>
        </div>

        <div className="dashboard-card">
          <h2>02</h2>
          <h3>Settings</h3>
          <p>Manage your account settings.</p>
        </div>

        <div className="dashboard-card">
          <h2>03</h2>
          <h3>Activity</h3>
          <p>Check your recent activities.</p>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;