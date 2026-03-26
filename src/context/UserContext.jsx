import { createContext, useContext, useMemo } from 'react';
import useFetch from '../hooks/useFetch';

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const { data, loading, error } = useFetch('https://dummyjson.com/users');

  const value = useMemo(
    () => ({
      users: data?.users ?? [],
      loading,
      error,
    }),
    [data, loading, error]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUserContext() {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error('useUserContext must be used inside UserProvider');
  }

  return context;
}
