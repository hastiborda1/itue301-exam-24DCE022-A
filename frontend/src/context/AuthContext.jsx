import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [customer, setCustomer] = useState(() => {
    const saved = localStorage.getItem('customer');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [role, setRole] = useState(() => localStorage.getItem('role'));

  function login(customerData, authToken) {
    const userRole = customerData.role || 'customer';
    setCustomer(customerData);
    setToken(authToken);
    setRole(userRole);
    localStorage.setItem('customer', JSON.stringify(customerData));
    localStorage.setItem('token', authToken);
    localStorage.setItem('role', userRole);
  }

  function logout() {
    setCustomer(null);
    setToken(null);
    setRole(null);
    localStorage.removeItem('customer');
    localStorage.removeItem('token');
    localStorage.removeItem('role');
  }

  return (
    <AuthContext.Provider value={{ customer, token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
