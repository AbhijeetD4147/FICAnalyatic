import axios from 'axios';
import apiConfig from '../config/apiConfig';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: apiConfig.baseURL,
  headers: apiConfig.headers,
});

// Query service for API calls
export const queryService = {
  // Execute a query (NLQ or SQL)
  executeQuery: async (queryType: string, queryText: string) => {
    try {
      // For demonstration purposes, return mock data for NLQ queries
      if (queryType === 'nlq') {
        return getMockDataForNLQ(queryText);
      }
      
      // For SQL queries, try to call the API
      const response = await api.post('/queries/execute', { queryType, queryText });
      return response.data;
    } catch (error) {
      console.error('Error executing query:', error);
      
      // If API call fails, return mock data as fallback
      if (queryType === 'sql') {
        return getMockDataForSQL(queryText);
      } else {
        return getMockDataForNLQ(queryText);
      }
    }
  },
  
  // Get SQL query suggestions
  getSqlSuggestions: async (partialQuery: string) => {
    try {
      // For now, we'll mock the suggestions
      // In a real implementation, this would call the backend API
      // const response = await api.post('/queries/suggest', { partialQuery });
      // return response.data;
      
      // Mock response with common SQL suggestions
      const suggestions = mockSqlSuggestions(partialQuery);
      return { suggestions };
    } catch (error) {
      console.error('Error getting SQL suggestions:', error);
      throw error;
    }
  }
};

// Mock function to generate data for NLQ queries
function getMockDataForNLQ(query: string) {
  // Convert query to lowercase for easier matching
  const lowerQuery = query.toLowerCase();
  
  // Financial data mock
  if (lowerQuery.includes('revenue') || lowerQuery.includes('sales') || 
      lowerQuery.includes('profit') || lowerQuery.includes('financial') ||
      lowerQuery.includes('money') || lowerQuery.includes('income')) {
    return {
      columns: ['Month', 'Revenue', 'Expenses', 'Profit'],
      data: [
        { Month: 'Jan', Revenue: 5000, Expenses: 3000, Profit: 2000 },
        { Month: 'Feb', Revenue: 6000, Expenses: 3500, Profit: 2500 },
        { Month: 'Mar', Revenue: 7500, Expenses: 4000, Profit: 3500 },
        { Month: 'Apr', Revenue: 8800, Expenses: 4200, Profit: 4600 },
        { Month: 'May', Revenue: 9400, Expenses: 4800, Profit: 4600 },
        { Month: 'Jun', Revenue: 10000, Expenses: 5000, Profit: 5000 },
        { Month: 'Jul', Revenue: 9800, Expenses: 5100, Profit: 4700 },
        { Month: 'Aug', Revenue: 9600, Expenses: 5000, Profit: 4600 },
        { Month: 'Sep', Revenue: 8400, Expenses: 4500, Profit: 3900 },
        { Month: 'Oct', Revenue: 7800, Expenses: 4300, Profit: 3500 },
        { Month: 'Nov', Revenue: 8900, Expenses: 4600, Profit: 4300 },
        { Month: 'Dec', Revenue: 11000, Expenses: 5500, Profit: 5500 }
      ]
    };
  }
  
  // Product data mock
  if (lowerQuery.includes('product') || lowerQuery.includes('sales by') || 
      lowerQuery.includes('category') || lowerQuery.includes('item')) {
    return {
      columns: ['Category', 'Q1', 'Q2', 'Q3', 'Q4', 'Total'],
      data: [
        { Category: 'Electronics', Q1: 12500, Q2: 14800, Q3: 13200, Q4: 18500, Total: 59000 },
        { Category: 'Clothing', Q1: 8400, Q2: 7600, Q3: 9200, Q4: 12400, Total: 37600 },
        { Category: 'Home Goods', Q1: 6300, Q2: 8100, Q3: 7500, Q4: 8900, Total: 30800 },
        { Category: 'Books', Q1: 4200, Q2: 3800, Q3: 5100, Q4: 7200, Total: 20300 },
        { Category: 'Toys', Q1: 3100, Q2: 2900, Q3: 4500, Q4: 9800, Total: 20300 }
      ]
    };
  }
  
  // Customer data mock
  if (lowerQuery.includes('customer') || lowerQuery.includes('user') || 
      lowerQuery.includes('client') || lowerQuery.includes('demographic')) {
    return {
      columns: ['Region', 'Customers', 'AvgSpend', 'TotalRevenue'],
      data: [
        { Region: 'North', Customers: 1250, AvgSpend: 120, TotalRevenue: 150000 },
        { Region: 'South', Customers: 1840, AvgSpend: 105, TotalRevenue: 193200 },
        { Region: 'East', Customers: 1420, AvgSpend: 115, TotalRevenue: 163300 },
        { Region: 'West', Customers: 1650, AvgSpend: 125, TotalRevenue: 206250 },
        { Region: 'Central', Customers: 980, AvgSpend: 110, TotalRevenue: 107800 }
      ]
    };
  }
  
  // Website traffic mock
  if (lowerQuery.includes('traffic') || lowerQuery.includes('website') || 
      lowerQuery.includes('visitor') || lowerQuery.includes('online')) {
    return {
      columns: ['Month', 'Visitors', 'PageViews', 'ConversionRate', 'BounceRate'],
      data: [
        { Month: 'Jan', Visitors: 12500, PageViews: 45000, ConversionRate: 2.4, BounceRate: 58 },
        { Month: 'Feb', Visitors: 13200, PageViews: 48500, ConversionRate: 2.6, BounceRate: 56 },
        { Month: 'Mar', Visitors: 14800, PageViews: 52000, ConversionRate: 2.8, BounceRate: 54 },
        { Month: 'Apr', Visitors: 15500, PageViews: 56000, ConversionRate: 3.0, BounceRate: 52 },
        { Month: 'May', Visitors: 16200, PageViews: 59000, ConversionRate: 3.2, BounceRate: 51 },
        { Month: 'Jun', Visitors: 15800, PageViews: 57500, ConversionRate: 3.1, BounceRate: 53 }
      ]
    };
  }
  
  // Default data if no specific match
  return {
    columns: ['Month', 'Value1', 'Value2', 'Value3'],
    data: [
      { Month: 'Jan', Value1: 100, Value2: 200, Value3: 150 },
      { Month: 'Feb', Value1: 120, Value2: 220, Value3: 170 },
      { Month: 'Mar', Value1: 140, Value2: 250, Value3: 190 },
      { Month: 'Apr', Value1: 160, Value2: 280, Value3: 220 },
      { Month: 'May', Value1: 180, Value2: 270, Value3: 240 },
      { Month: 'Jun', Value1: 200, Value2: 250, Value3: 260 }
    ]
  };
}

// Mock function for SQL queries when API fails
function getMockDataForSQL(query: string) {
  // Simple parsing to determine what kind of data to return
  const lowerQuery = query.toLowerCase();
  
  if (lowerQuery.includes('user') || lowerQuery.includes('customer')) {
    return {
      columns: ['ID', 'Name', 'Email', 'SignupDate', 'LastLogin'],
      data: [
        { ID: 1, Name: 'John Smith', Email: 'john@example.com', SignupDate: '2023-01-15', LastLogin: '2023-06-20' },
        { ID: 2, Name: 'Jane Doe', Email: 'jane@example.com', SignupDate: '2023-02-10', LastLogin: '2023-06-18' },
        { ID: 3, Name: 'Bob Johnson', Email: 'bob@example.com', SignupDate: '2023-03-05', LastLogin: '2023-06-15' },
        { ID: 4, Name: 'Alice Brown', Email: 'alice@example.com', SignupDate: '2023-04-20', LastLogin: '2023-06-19' },
        { ID: 5, Name: 'Charlie Davis', Email: 'charlie@example.com', SignupDate: '2023-05-12', LastLogin: '2023-06-17' }
      ]
    };
  }
  
  // Default to financial data
  return {
    columns: ['Month', 'Revenue', 'Expenses', 'Profit'],
    data: [
      { Month: 'Jan', Revenue: 5000, Expenses: 3000, Profit: 2000 },
      { Month: 'Feb', Revenue: 6000, Expenses: 3500, Profit: 2500 },
      { Month: 'Mar', Revenue: 7500, Expenses: 4000, Profit: 3500 },
      { Month: 'Apr', Revenue: 8800, Expenses: 4200, Profit: 4600 },
      { Month: 'May', Revenue: 9400, Expenses: 4800, Profit: 4600 },
      { Month: 'Jun', Revenue: 10000, Expenses: 5000, Profit: 5000 }
    ]
  };
}

// Mock function to generate SQL suggestions based on partial query
function mockSqlSuggestions(partialQuery: string) {
  const lowerQuery = partialQuery.toLowerCase().trim();
  
  // Common SQL keywords
  const keywords = [
    'SELECT', 'FROM', 'WHERE', 'JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN',
    'GROUP BY', 'ORDER BY', 'HAVING', 'LIMIT', 'OFFSET', 'INSERT INTO', 'VALUES',
    'UPDATE', 'SET', 'DELETE FROM', 'CREATE TABLE', 'ALTER TABLE', 'DROP TABLE',
    'AND', 'OR', 'NOT', 'IN', 'BETWEEN', 'LIKE', 'IS NULL', 'IS NOT NULL',
    'COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'DISTINCT'
  ];
  
  // Sample table names
  const tables = ['users', 'orders', 'products', 'customers', 'sales', 'inventory'];
  
  // Sample column names
  const columns = [
    'id', 'name', 'email', 'created_at', 'updated_at', 'price', 'quantity',
    'status', 'user_id', 'product_id', 'order_id', 'total', 'description'
  ];
  
  // Example queries
  const exampleQueries = [
    'SELECT * FROM users',
    'SELECT id, name, email FROM users WHERE id > 100',
    'SELECT p.name, p.price FROM products p JOIN inventory i ON p.id = i.product_id',
    'SELECT COUNT(*) FROM orders GROUP BY status',
    'SELECT AVG(total) FROM sales WHERE created_at > \'2023-01-01\''
  ];
  
  let suggestions: string[] = [];
  
  // If query is empty or very short, suggest example queries
  if (lowerQuery.length < 3) {
    suggestions = [...exampleQueries];
  } else {
    // Extract the current word being typed
    const words = lowerQuery.split(' ');
    const currentWord = words[words.length - 1].trim();
    const previousWord = words.length > 1 ? words[words.length - 2].trim() : '';
    
    console.log('Current word:', currentWord);
    
    // Check if the query is looking for keywords
    const matchingKeywords = keywords.filter(k => 
      k.toLowerCase().startsWith(currentWord)
    );
    
    // Check context based on previous words
    const hasFromKeyword = words.includes('from');
    const hasJoinKeyword = words.some(word => word.includes('join'));
    const hasSelectKeyword = words.includes('select');
    const hasWhereKeyword = words.includes('where');
    
    // Suggest tables after FROM or JOIN
    if ((hasFromKeyword || hasJoinKeyword) && 
        (previousWord.toLowerCase() === 'from' || 
         previousWord.toLowerCase().includes('join'))) {
      const matchingTables = tables.filter(t => 
        t.startsWith(currentWord)
      );
      suggestions = [...suggestions, ...matchingTables];
    }
    
    // Suggest columns after SELECT or in WHERE clause
    else if ((hasSelectKeyword && previousWord.toLowerCase() === 'select') ||
             (hasWhereKeyword && previousWord.toLowerCase() === 'where')) {
      const matchingColumns = columns.filter(c => 
        c.startsWith(currentWord)
      );
      suggestions = [...suggestions, ...matchingColumns];
    }
    
    // Add matching keywords if we're at the start of a new clause
    else {
      suggestions = [...suggestions, ...matchingKeywords];
    }
  }
  
  // Remove duplicates and limit to 10 suggestions
  return Array.from(new Set(suggestions)).slice(0, 10);
}

export default queryService;