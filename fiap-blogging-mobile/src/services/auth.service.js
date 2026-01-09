import api from './api.service';
import { API_ENDPOINTS } from '../config/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const authService = {
  // Login de professor
  loginTeacher: async (email, password) => {
    try {
      const response = await api.post(API_ENDPOINTS.LOGIN_TEACHER, {
        email,
        password,
      });
      
      if (response.data.success) {
        const { token, user, role } = response.data.data;
        
        // Salvar dados no AsyncStorage
        await AsyncStorage.setItem('@token', token);
        await AsyncStorage.setItem('@user', JSON.stringify(user));
        await AsyncStorage.setItem('@userRole', role);
        
        return { success: true, data: { token, user, role } };
      }
      
      return { success: false, message: 'Erro ao fazer login' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao fazer login',
      };
    }
  },

  // Login de aluno
  loginStudent: async (email, password) => {
    try {
      const response = await api.post(API_ENDPOINTS.LOGIN_STUDENT, {
        email,
        password,
      });
      
      if (response.data.success) {
        const { token, user, role } = response.data.data;
        
        // Salvar dados no AsyncStorage
        await AsyncStorage.setItem('@token', token);
        await AsyncStorage.setItem('@user', JSON.stringify(user));
        await AsyncStorage.setItem('@userRole', role);
        
        return { success: true, data: { token, user, role } };
      }
      
      return { success: false, message: 'Erro ao fazer login' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao fazer login',
      };
    }
  },

  // Logout
  logout: async () => {
    try {
      await AsyncStorage.multiRemove(['@token', '@user', '@userRole']);
      return { success: true };
    } catch (error) {
      return { success: false, message: 'Erro ao fazer logout' };
    }
  },

  // Obter perfil do usuário
  getProfile: async () => {
    try {
      const response = await api.get(API_ENDPOINTS.PROFILE);
      
      if (response.data.success) {
        return { success: true, data: response.data.data };
      }
      
      return { success: false, message: 'Erro ao buscar perfil' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao buscar perfil',
      };
    }
  },

  // Verificar se está autenticado
  isAuthenticated: async () => {
    try {
      const token = await AsyncStorage.getItem('@token');
      return !!token;
    } catch (error) {
      return false;
    }
  },

  // Obter dados do usuário do AsyncStorage
  getUserData: async () => {
    try {
      const user = await AsyncStorage.getItem('@user');
      const role = await AsyncStorage.getItem('@userRole');
      
      return {
        user: user ? JSON.parse(user) : null,
        role: role || null,
      };
    } catch (error) {
      return { user: null, role: null };
    }
  },
};

