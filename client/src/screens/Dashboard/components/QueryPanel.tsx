import { useState, useEffect, useRef } from 'react';
import { Controlled as CodeMirror } from 'react-codemirror2';
import { sql } from '@codemirror/lang-sql';
import queryService from '../../../api/services/queryService';

// Import CodeMirror styles
import 'codemirror/lib/codemirror.css';
import 'codemirror/theme/material.css';
import 'codemirror/addon/hint/show-hint.css';

// Import CodeMirror addons
import 'codemirror/addon/hint/show-hint';
import 'codemirror/addon/hint/sql-hint';
import 'codemirror/mode/sql/sql';

type QueryPanelProps = {
  queryType: string;
  setQueryType: (type: string) => void;
  queryText: string;
  setQueryText: (text: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
};

const QueryPanel = ({ 
  queryType, 
  setQueryType, 
  queryText, 
  setQueryText, 
  onSubmit,
  isLoading 
}: QueryPanelProps) => {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedSuggestion, setSelectedSuggestion] = useState(-1);
  const suggestionsRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<any>(null);
  
  // Fetch SQL suggestions when query text changes
  useEffect(() => {
    if (queryType === 'sql' && queryText.trim()) {
      const fetchSuggestions = async () => {
        try {
          const result = await queryService.getSqlSuggestions(queryText);
          setSuggestions(result.suggestions);
          setShowSuggestions(result.suggestions.length > 0);
        } catch (error) {
          console.error('Error fetching suggestions:', error);
          setSuggestions([]);
          setShowSuggestions(false);
        }
      };
      
      // Debounce the suggestions request
      const timer = setTimeout(() => {
        fetchSuggestions();
      }, 300);
      
      return () => clearTimeout(timer);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [queryType, queryText]);
  
  // Handle click outside to close suggestions
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  // Handle suggestion selection with keyboard
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showSuggestions) return;
    
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedSuggestion(prev => (prev + 1) % suggestions.length);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedSuggestion(prev => (prev - 1 + suggestions.length) % suggestions.length);
        break;
      case 'Enter':
        if (selectedSuggestion >= 0) {
          e.preventDefault();
          applySuggestion(suggestions[selectedSuggestion]);
        }
        break;
      case 'Escape':
        setShowSuggestions(false);
        break;
    }
  };
  
  // Apply the selected suggestion
  const applySuggestion = (suggestion: string) => {
    // Get the current query text and split it into words
    const words = queryText.split(' ');
    
    // Replace the last word with the suggestion
    if (words.length > 0) {
      words[words.length - 1] = suggestion;
      setQueryText(words.join(' '));
    } else {
      // If there are no words yet, just set the suggestion
      setQueryText(suggestion);
    }
    
    setShowSuggestions(false);
    setSelectedSuggestion(-1);
    
    // Focus back on the editor after applying suggestion
    if (editorRef.current) {
      editorRef.current.focus();
    }
  };
  
  // CodeMirror options
  const codeMirrorOptions = {
    mode: 'text/x-sql',
    theme: 'material',
    lineNumbers: true,
    lineWrapping: true,
    extraKeys: {
      'Ctrl-Space': 'autocomplete',
      'Tab': 'autocomplete'
    },
    hintOptions: {
      tables: {
        users: ['id', 'name', 'email', 'created_at', 'updated_at'],
        orders: ['id', 'user_id', 'total', 'status', 'created_at'],
        products: ['id', 'name', 'price', 'description'],
        customers: ['id', 'name', 'email', 'phone'],
        sales: ['id', 'product_id', 'quantity', 'total', 'date'],
        inventory: ['id', 'product_id', 'quantity', 'location']
      }
    }
  };
  
  return (
    <div className="query-panel">
      <div className="query-tabs">
        <button 
          className={`query-tab ${queryType === 'nlq' ? 'active' : ''}`}
          onClick={() => setQueryType('nlq')}
        >
          NLQ
        </button>
        <button 
          className={`query-tab ${queryType === 'sql' ? 'active' : ''}`}
          onClick={() => setQueryType('sql')}
        >
          SQL Query
        </button>
      </div>
      
      <div className="query-input-container">
        {queryType === 'nlq' ? (
          <input 
            type="text" 
            className="nlq-input"
            placeholder="Ask a question about your data..."
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
          />
        ) : (
          <div className="sql-editor-container" onKeyDown={handleKeyDown}>
            <CodeMirror
              value={queryText}
              options={codeMirrorOptions}
              onBeforeChange={(editor, data, value) => {
                setQueryText(value);
              }}
              editorDidMount={editor => {
                editorRef.current = editor;
              }}
            />
            
            {showSuggestions && (
              <div className="sql-suggestions" ref={suggestionsRef}>
                {suggestions.map((suggestion, index) => (
                  <div 
                    key={index}
                    className={`suggestion-item ${index === selectedSuggestion ? 'selected' : ''}`}
                    onClick={() => applySuggestion(suggestion)}
                    onMouseEnter={() => setSelectedSuggestion(index)}
                  >
                    {suggestion}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      
      <div className="query-actions">
        <button 
          className="suggestion-btn"
          onClick={() => setShowSuggestions(prev => !prev)}
          disabled={isLoading || queryType !== 'sql'}
        >
          Show Suggestions
        </button>
        <button 
          className="run-query-btn"
          onClick={onSubmit}
          disabled={isLoading || !queryText.trim()}
        >
          {isLoading ? 'Running...' : 'Run Query'}
        </button>
      </div>
    </div>
  );
};

export default QueryPanel;