import { Link } from 'react-router-dom';

type SidebarProps = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
};

const Sidebar = ({ activeTab, setActiveTab }: SidebarProps) => {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'data-explorer', label: 'Data Explorer', icon: '🔍' },
    { id: 'databases', label: 'Databases', icon: '💾' },
    { id: 'users', label: 'Users', icon: '👥' },
  ];
  
  return (
    <div className="dashboard-sidebar">
      <div className="sidebar-header">
        <h2>FIC Analytics</h2>
      </div>
      
      <nav className="sidebar-nav">
        <ul>
          {tabs.map(tab => (
            <li 
              key={tab.id} 
              className={activeTab === tab.id ? 'active' : ''}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="nav-icon">{tab.icon}</span>
              {tab.id === 'users' ? (
                <Link to="/users">{tab.label}</Link>
              ) : (
                <span>{tab.label}</span>
              )}
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="sidebar-footer">
        <Link to="/" className="home-link">Back to Home</Link>
      </div>
    </div>
  );
};

export default Sidebar;