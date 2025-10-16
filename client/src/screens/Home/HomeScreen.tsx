import { Link } from 'react-router-dom';

const HomeScreen = () => {
  return (
    <div className="home-container">
      <h1>Welcome to FIC Analytics</h1>
      <p>Select an option below to get started:</p>
      
      <div className="navigation-links">
        <Link to="/dashboard" className="nav-link">
          <div className="nav-card">
            <h2>Data Explorer</h2>
            <p>Analyze and visualize your data</p>
          </div>
        </Link>
        
        <Link to="/users" className="nav-link">
          <div className="nav-card">
            <h2>User Management</h2>
            <p>View, add, edit, and delete users</p>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default HomeScreen;