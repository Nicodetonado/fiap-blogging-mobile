import api from './api.service';
import { API_ENDPOINTS } from '../config/api';

export const studentService = {
  // Listar todos os alunos
  getAllStudents: async (page = 1, limit = 10) => {
    try {
      const response = await api.get(API_ENDPOINTS.STUDENTS, {
        params: { page, limit },
      });
      
      if (response.data.success) {
        return { success: true, data: response.data.data };
      }
      
      return { success: false, message: 'Erro ao buscar alunos' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao buscar alunos',
      };
    }
  },

  // Buscar alunos
  searchStudents: async (searchTerm, page = 1, limit = 10) => {
    try {
      const response = await api.get(API_ENDPOINTS.STUDENTS_SEARCH, {
        params: { q: searchTerm, page, limit },
      });
      
      if (response.data.success) {
        return { success: true, data: response.data.data };
      }
      
      return { success: false, message: 'Erro ao buscar alunos' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao buscar alunos',
      };
    }
  },

  // Obter aluno por ID
  getStudentById: async (id) => {
    try {
      const response = await api.get(API_ENDPOINTS.STUDENT_BY_ID(id));
      
      if (response.data.success) {
        return { success: true, data: response.data.data };
      }
      
      return { success: false, message: 'Erro ao buscar aluno' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao buscar aluno',
      };
    }
  },

  // Criar aluno
  createStudent: async (studentData) => {
    try {
      const response = await api.post(API_ENDPOINTS.STUDENTS, studentData);
      
      if (response.data.success) {
        return { success: true, data: response.data.data };
      }
      
      return { success: false, message: 'Erro ao criar aluno' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao criar aluno',
      };
    }
  },

  // Atualizar aluno
  updateStudent: async (id, studentData) => {
    try {
      const response = await api.put(API_ENDPOINTS.STUDENT_BY_ID(id), studentData);
      
      if (response.data.success) {
        return { success: true, data: response.data.data };
      }
      
      return { success: false, message: 'Erro ao atualizar aluno' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao atualizar aluno',
      };
    }
  },

  // Excluir aluno
  deleteStudent: async (id) => {
    try {
      const response = await api.delete(API_ENDPOINTS.STUDENT_BY_ID(id));
      
      if (response.data.success) {
        return { success: true };
      }
      
      return { success: false, message: 'Erro ao excluir aluno' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao excluir aluno',
      };
    }
  },
};

