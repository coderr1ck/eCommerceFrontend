import { useState, useEffect, useCallback } from 'react';
import { Search, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

function SearchBar({ 
  value = '', 
  onSearch, 
  placeholder,
  debounceMs = 300,
  maxLength = 50,
  className = ''
}) {
  const { t } = useTranslation();
  const [inputValue, setInputValue] = useState(value);

  // Sync with external value
  useEffect(() => {
    setInputValue(value);
  }, [value]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onSearch && inputValue !== value) {
        onSearch(inputValue);
      }
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [inputValue, debounceMs, onSearch, value]);

  const handleChange = (e) => {
    const newValue = e.target.value;
    // Allow only alphanumeric and spaces (matches backend pattern)
    if (/^[a-zA-Z0-9\s]*$/.test(newValue) && newValue.length <= maxLength) {
      setInputValue(newValue);
    }
  };

  const handleClear = () => {
    setInputValue('');
    if (onSearch) {
      onSearch('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (onSearch) {
        onSearch(inputValue);
      }
    }
  };

  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search className="h-5 w-5 text-muted" />
      </div>
      <input
        type="text"
        value={inputValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder || t('searchPlaceholder')}
        className="block w-full pl-10 pr-10 py-2 border border-muted/30 rounded-lg bg-background text-text placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
      />
      {inputValue && (
        <button
          onClick={handleClear}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-muted hover:text-text"
        >
          <X className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
