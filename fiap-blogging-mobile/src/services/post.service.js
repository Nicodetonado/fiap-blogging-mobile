import api from './api.service';
import { API_ENDPOINTS } from '../config/api';

export const postService = {
  // Listar todos os posts
  getAllPosts: async (page = 1, limit = 10) => {
    try {
      const response = await api.get(API_ENDPOINTS.POSTS, {
        params: { page, limit },
      });
      
      if (response.data.success) {
        return { success: true, data: response.data.data };
      }
      
      return { success: false, message: 'Erro ao buscar posts' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao buscar posts',
      };
    }
  },

  // Buscar posts
  searchPosts: async (searchTerm, page = 1, limit = 10) => {
    try {
      const response = await api.get(API_ENDPOINTS.POSTS_SEARCH, {
        params: { q: searchTerm, page, limit },
      });
      
      if (response.data.success) {
        return { success: true, data: response.data.data };
      }
      
      return { success: false, message: 'Erro ao buscar posts' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao buscar posts',
      };
    }
  },

  // Obter post por ID
  getPostById: async (id) => {
    try {
      const response = await api.get(API_ENDPOINTS.POST_BY_ID(id));
      
      if (response.data.success) {
        return { success: true, data: response.data.data };
      }
      
      return { success: false, message: 'Erro ao buscar post' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao buscar post',
      };
    }
  },

  // Criar post
  createPost: async (postData) => {
    try {
      const response = await api.post(API_ENDPOINTS.POSTS, postData);
      
      if (response.data.success) {
        return { success: true, data: response.data.data };
      }
      
      return { success: false, message: 'Erro ao criar post' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao criar post',
      };
    }
  },

  // Atualizar post
  updatePost: async (id, postData) => {
    try {
      const response = await api.put(API_ENDPOINTS.POST_BY_ID(id), postData);
      
      if (response.data.success) {
        return { success: true, data: response.data.data };
      }
      
      return { success: false, message: 'Erro ao atualizar post' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao atualizar post',
      };
    }
  },

  // Excluir post
  deletePost: async (id) => {
    try {
      const response = await api.delete(API_ENDPOINTS.POST_BY_ID(id));
      
      if (response.data.success) {
        return { success: true };
      }
      
      return { success: false, message: 'Erro ao excluir post' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao excluir post',
      };
    }
  },
};

