/* eslint-disable react-refresh/only-export-components */
// Global context for loading and sharing the available users list across the app.
import { createContext, useState, useEffect } from 'react';
import { fetchUsers } from '../services/api';
import { ERROR_MESSAGES } from '../constants/appConstants';

export const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadUsers() {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchUsers();
        if (active) {
          setUsers(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message || ERROR_MESSAGES.UNEXPECTED_API_ERROR);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadUsers();

    return () => {
      active = false;
    };
  }, []);

  return <UserContext.Provider value={{ users, loading, error }}>{children}</UserContext.Provider>;
}
