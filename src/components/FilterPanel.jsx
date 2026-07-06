// Filter panel for filtering tasks by assignee using the global user context.
import { useContext, useState, useRef, useEffect } from 'react';
import { UserContext } from '../context/UserContext';
import { FILTER_LABELS } from '../constants/appConstants';

function FilterPanel({ selectedUser, onFilterChange }) {
  // Access users from the global context
  const { users, loading, error } = useContext(UserContext);

  // State for dropdown visibility and search
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef(null);

  // Filter users based on search term
  const filteredUsers = users.filter((user) => user.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleUserSelect = (userName) => {
    onFilterChange(selectedUser === userName ? null : userName);
    setIsOpen(false);
    setSearchTerm('');
  };

  const handleClearFilter = () => {
    onFilterChange(null);
    setIsOpen(false);
    setSearchTerm('');
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  return (
    <div className="filter-panel">
      <div className="filter-header">
        <h3 className="filter-title">{FILTER_LABELS.TITLE}</h3>
      </div>

      {/* Display current filter or dropdown trigger */}
      <div className="filter-trigger-wrapper" ref={dropdownRef}>
        <button type="button" className="filter-trigger-btn" onClick={() => setIsOpen(!isOpen)}>
          <span className="filter-trigger-text">
            {selectedUser ? `${FILTER_LABELS.TRIGGER_TEXT_FILTERED} ${selectedUser}` : FILTER_LABELS.TRIGGER_TEXT}
          </span>
          <svg className="filter-trigger-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>

        {/* Dropdown menu with search and table */}
        {isOpen && (
          <div className="filter-dropdown">
            {/* Search input */}
            <div className="filter-search-wrapper">
              <input
                type="text"
                className="filter-search-input"
                placeholder={FILTER_LABELS.SEARCH_PLACEHOLDER}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                autoFocus
              />
            </div>

            {/* Error message */}
            {error && <div className="filter-error">{error}</div>}

            {/* Users list - clickable items */}
            {!loading && users.length > 0 ? (
              <div className="filter-users-list">
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <button
                      key={user.id}
                      type="button"
                      className={`filter-user-item ${selectedUser === user.name ? 'active' : ''}`}
                      onClick={() => handleUserSelect(user.name)}
                    >
                      {user.name}
                    </button>
                  ))
                ) : (
                  <div className="filter-empty">
                    {FILTER_LABELS.NO_USERS_MATCH} "{searchTerm}"
                  </div>
                )}
              </div>
            ) : (
              <div className="filter-empty">{FILTER_LABELS.NO_USERS_AVAILABLE}</div>
            )}

            {/* Clear filter button */}
            {selectedUser && (
              <div className="filter-actions">
                <button type="button" className="filter-clear-btn" onClick={handleClearFilter}>
                  {FILTER_LABELS.CLEAR_BUTTON}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default FilterPanel;
