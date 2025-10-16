import { useState } from 'react';
import { 
  BarChart, Bar, 
  LineChart, Line,
  PieChart, Pie, Cell,
  AreaChart, Area,
  ScatterChart, Scatter,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ComposedChart, Treemap,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';

type ResultsPanelProps = {
  results: any;
  isLoading: boolean;
};

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#0088fe', '#00C49F'];

const ResultsPanel = ({ results, isLoading }: ResultsPanelProps) => {
  const [activeTab, setActiveTab] = useState('chart');
  const [chartType, setChartType] = useState('bar');
  const [dataView, setDataView] = useState('standard'); // 'standard', 'grouped', 'stacked'
  
  if (isLoading) {
    return (
      <div className="results-panel loading">
        <div className="loading-spinner"></div>
        <p>Running query...</p>
      </div>
    );
  }
  
  if (!results) {
    return (
      <div className="results-panel empty">
        <p>Run a query to see results</p>
      </div>
    );
  }
  
  const renderChart = () => {
    switch(chartType) {
      case 'bar':
        return (
          <BarChart data={results.data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="Month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Revenue" fill="#8884d8" />
            <Bar dataKey="Expenses" fill="#82ca9d" />
            <Bar dataKey="Profit" fill="#ffc658" />
          </BarChart>
        );
      case 'stackedBar':
        return (
          <BarChart data={results.data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="Month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Revenue" stackId="a" fill="#8884d8" />
            <Bar dataKey="Expenses" stackId="a" fill="#82ca9d" />
            <Bar dataKey="Profit" stackId="a" fill="#ffc658" />
          </BarChart>
        );
      case 'line':
        return (
          <LineChart data={results.data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="Month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="Revenue" stroke="#8884d8" activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="Expenses" stroke="#82ca9d" />
            <Line type="monotone" dataKey="Profit" stroke="#ffc658" />
          </LineChart>
        );
      case 'area':
        return (
          <AreaChart data={results.data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="Month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Area type="monotone" dataKey="Revenue" stackId="1" stroke="#8884d8" fill="#8884d8" />
            <Area type="monotone" dataKey="Expenses" stackId="1" stroke="#82ca9d" fill="#82ca9d" />
            <Area type="monotone" dataKey="Profit" stackId="1" stroke="#ffc658" fill="#ffc658" />
          </AreaChart>
        );
      case 'pie':
        return (
          <PieChart>
            <Pie
              data={results.data.map((item: { Month: string; Revenue: number }) => ({ name: item.Month, value: item.Revenue }))}              
              cx="50%"
              cy="50%"
              labelLine={true}
              label={({ name, percent }: { name: string; percent?: number }) => `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {results.data.map((entry: { Month: string; Revenue: number }, index: number) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        );
      case 'donut':
        return (
          <PieChart>
            <Pie
              data={results.data.map((item: { Month: string; Revenue: number }) => ({ name: item.Month, value: item.Revenue }))}              
              cx="50%"
              cy="50%"
              labelLine={true}
              label={({ name, percent }: { name: string; percent?: number }) => `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`}
              innerRadius={40}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {results.data.map((entry: { Month: string; Revenue: number }, index: number) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        );
      case 'radar':
        return (
          <RadarChart cx="50%" cy="50%" outerRadius={90} width={500} height={350} data={results.data}>
            <PolarGrid />
            <PolarAngleAxis dataKey="Month" />
            <PolarRadiusAxis />
            <Radar name="Revenue" dataKey="Revenue" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
            <Radar name="Expenses" dataKey="Expenses" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
            <Radar name="Profit" dataKey="Profit" stroke="#ffc658" fill="#ffc658" fillOpacity={0.6} />
            <Legend />
          </RadarChart>
        );
      case 'scatter':
        return (
          <ScatterChart>
            <CartesianGrid />
            <XAxis type="number" dataKey="Revenue" name="Revenue" />
            <YAxis type="number" dataKey="Expenses" name="Expenses" />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} />
            <Legend />
            <Scatter name="Months" data={results.data} fill="#8884d8" />
          </ScatterChart>
        );
      case 'composed':
        return (
          <ComposedChart data={results.data}>
            <CartesianGrid stroke="#f5f5f5" />
            <XAxis dataKey="Month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Revenue" barSize={20} fill="#8884d8" />
            <Line type="monotone" dataKey="Expenses" stroke="#ff7300" />
            <Area type="monotone" dataKey="Profit" fill="#82ca9d" stroke="#82ca9d" />
          </ComposedChart>
        );
      case 'treemap':
        return (
          <Treemap
            width={500}
            height={300}
            data={results.data.map((item: { Month: string; Revenue: number }) => ({
              name: item.Month,
              size: item.Revenue,
            }))}
            dataKey="size"
            aspectRatio={4 / 3}
            stroke="#fff"
            fill="#8884d8"
          />
        );
      default:
        return (
          <BarChart data={results.data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="Month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Revenue" fill="#8884d8" />
            <Bar dataKey="Expenses" fill="#82ca9d" />
            <Bar dataKey="Profit" fill="#ffc658" />
          </BarChart>
        );
    }
  };
  
  const renderTableView = () => {
    if (dataView === 'standard') {
      return (
        <table className="results-table">
          <thead>
            <tr>
              {results.columns.map((column: string) => (
                <th key={column}>{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {results.data.map((row: any, index: number) => (
              <tr key={index}>
                {results.columns.map((column: string) => (
                  <td key={`${index}-${column}`}>{row[column]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
    } else if (dataView === 'card') {
      return (
        <div className="card-view">
          {results.data.map((row: any, index: number) => (
            <div key={index} className="data-card">
              <h3>{row.Month}</h3>
              <div className="card-content">
                {Object.entries(row)
                  .filter(([key]) => key !== 'Month')
                  .map(([key, value]) => (
                    <div key={key} className="card-item">
                      <span className="item-label">{key}:</span>
                      <span className="item-value">{String(value)}</span>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      );
    } else if (dataView === 'heatmap') {
      // Simple CSS-based heatmap
      return (
        <div className="heatmap-container">
          <table className="heatmap-table">
            <thead>
              <tr>
                {results.columns.map((column: string) => (
                  <th key={column}>{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {results.data.map((row: any, index: number) => (
                <tr key={index}>
                  {results.columns.map((column: string) => {
                    // Skip non-numeric values for heatmap coloring
                    const isNumeric = !isNaN(row[column]) && column !== 'Month';
                    const intensity = isNumeric 
                      ? Math.min(Math.max(row[column] / 10000, 0), 1) 
                      : 0;
                    
                    return (
                      <td 
                        key={`${index}-${column}`}
                        style={isNumeric ? {
                          backgroundColor: `rgba(52, 152, 219, ${intensity})`,
                          color: intensity > 0.7 ? 'white' : 'black'
                        } : {}}
                      >
                        {row[column]}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
  };
  
  return (
    <div className="results-panel">
      <div className="results-header">
        <div className="results-tabs">
          <button 
            className={`results-tab ${activeTab === 'chart' ? 'active' : ''}`}
            onClick={() => setActiveTab('chart')}
          >
            Chart
          </button>
          <button 
            className={`results-tab ${activeTab === 'table' ? 'active' : ''}`}
            onClick={() => setActiveTab('table')}
          >
            Table
          </button>
        </div>
        
        {activeTab === 'chart' && (
          <div className="chart-type-selector">
            <select 
              value={chartType} 
              onChange={(e) => setChartType(e.target.value)}
              className="chart-type-dropdown"
            >
              <option value="bar">Bar Chart</option>
              <option value="stackedBar">Stacked Bar Chart</option>
              <option value="line">Line Chart</option>
              <option value="area">Area Chart</option>
              <option value="pie">Pie Chart</option>
              <option value="donut">Donut Chart</option>
              <option value="radar">Radar Chart</option>
              <option value="scatter">Scatter Plot</option>
              <option value="composed">Composed Chart</option>
              <option value="treemap">Treemap</option>
            </select>
          </div>
        )}
        
        {activeTab === 'table' && (
          <div className="view-type-selector">
            <select 
              value={dataView} 
              onChange={(e) => setDataView(e.target.value)}
              className="chart-type-dropdown"
            >
              <option value="standard">Standard Table</option>
              <option value="card">Card View</option>
              <option value="heatmap">Heatmap</option>
            </select>
          </div>
        )}
      </div>
      
      <div className="results-content">
        {activeTab === 'chart' ? (
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={400}>
              {renderChart()}
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="table-container">
            {renderTableView()}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultsPanel;