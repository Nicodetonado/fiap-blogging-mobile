import api from './api.service';
import { API_ENDPOINTS } from '../config/api';

export const teacherService = {
  // Listar todos os professores
  getAllTeachers: async (page = 1, limit = 10) => {
    try {
      const response = await api.get(API_ENDPOINTS.TEACHERS, {
        params: { page, limit },
      });
      
      if (response.data.success) {
        return { success: true, data: response.data.data };
      }
      
      return { success: false, message: 'Erro ao buscar professores' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao buscar professores',
      };
    }
  },

  // Buscar professores
  searchTeachers: async (searchTerm, page = 1, limit = 10) => {
    try {
      const response = await api.get(API_ENDPOINTS.TEACHERS_SEARCH, {
        params: { q: searchTerm, page, limit },
      });
      
      if (response.data.success) {
        return { success: true, data: response.data.data };
      }
      
      return { success: false, message: 'Erro ao buscar professores' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao buscar professores',
      };
    }
  },

  // Obter professor por ID
  getTeacherById: async (id) => {
    try {
      const response = await api.get(API_ENDPOINTS.TEACHER_BY_ID(id));
      
      if (response.data.success) {
        return { success: true, data: response.data.data };
      }
      
      return { success: false, message: 'Erro ao buscar professor' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao buscar professor',
      };
    }
  },

  // Criar professor
  createTeacher: async (teacherData) => {
    try {
      const response = await api.post(API_ENDPOINTS.TEACHERS, teacherData);
      
      if (response.data.success) {
        return { success: true, data: response.data.data };
      }
      
      return { success: false, message: 'Erro ao criar professor' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao criar professor',
      };
    }
  },

  // Atualizar professor
  updateTeacher: async (id, teacherData) => {
    try {
      const response = await api.put(API_ENDPOINTS.TEACHER_BY_ID(id), teacherData);
      
      if (response.data.success) {
        return { success: true, data: response.data.data };
      }
      
      return { success: false, message: 'Erro ao atualizar professor' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao atualizar professor',
      };
    }
  },

  // Excluir professor
  deleteTeacher: async (id) => {
    try {
      const response = await api.delete(API_ENDPOINTS.TEACHER_BY_ID(id));
      
      if (response.data.success) {
        return { success: true };
      }
      
      return { success: false, message: 'Erro ao excluir professor' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao excluir professor',
      };
    }
  },
};

