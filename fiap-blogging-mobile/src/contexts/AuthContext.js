import React, { createContext, useState, useEffect, useContext } from 'react';
import { authService } from '../services/auth.service';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Carregar dados do usuário ao iniciar o app
  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const isAuth = await authService.isAuthenticated();
      
      if (isAuth) {
        const { user: userData, role } = await authService.getUserData();
        
        if (userData && role) {
          setUser(userData);
          setUserRole(role);
          setIsAuthenticated(true);
        }
      }
    } catch (error) {
      console.error('Erro ao carregar dados do usuário:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password, role) => {
    try {
      let result;
      
      if (role === 'teacher') {
        result = await authService.loginTeacher(email, password);
      } else {
        result = await authService.loginStudent(email, password);
      }
      
      if (result.success) {
        setUser(result.data.user);
        setUserRole(result.data.role);
        setIsAuthenticated(true);
        return { success: true };
      }
      
      return { success: false, message: result.message };
    } catch (error) {
      return {
        success: false,
        message: 'Erro ao fazer login',
      };
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
      setUser(null);
      setUserRole(null);
      setIsAuthenticated(false);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: 'Erro ao fazer logout',
      };
    }
  };

  const updateUser = (userData) => {
    setUser(userData);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        userRole,
        loading,
        isAuthenticated,
        login,
        logout,
        updateUser,
        isTeacher: userRole === 'teacher',
        isStudent: userRole === 'student',
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  
  return context;
};

