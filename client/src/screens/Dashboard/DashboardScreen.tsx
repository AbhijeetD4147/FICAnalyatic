import { useState } from 'react';
import Sidebar from './components/Sidebar';
import QueryPanel from './components/QueryPanel';
import ResultsPanel from './components/ResultsPanel';
import queryService from '../../api/services/queryService';
import './Dashboard.css';

const DashboardScreen = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [queryType, setQueryType] = useState('nlq'); // 'nlq' or 'sql'
  const [queryText, setQueryText] = useState('');
  const [queryResults, setQueryResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleQuerySubmit = async () => {
    if (!queryText.trim()) return;
    
    setIsLoading(true);
    
    try {
      // Use the query service to execute the query
      const response = await queryService.executeQuery(queryType, queryText);
      setQueryResults(response);
    } catch (error) {
      console.error('Error executing query:', error);
      // You could add error handling here
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Data Explorer</h1>
        </div>
        
        <div className="dashboard-main">
          <QueryPanel 
            queryType={queryType}
            setQueryType={setQueryType}
            queryText={queryText}
            setQueryText={setQueryText}
            onSubmit={handleQuerySubmit}
            isLoading={isLoading}
          />
          
          <ResultsPanel 
            results={queryResults}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  );
};

export default DashboardScreen;