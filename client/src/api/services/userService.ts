import axios from 'axios';
import apiConfig from '../config/apiConfig';
import { User, type CreateUserData } from '../../models/User';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: apiConfig.baseURL,
  headers: apiConfig.headers,
});

// User service for API calls
export const userService = {
  // Get all users
  getAll: async (): Promise<User[]> => {
    try {
      const response = await api.get('/users');
      return User.fromJsonArray(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  },
  
  // Get user by ID
  getById: async (id: number): Promise<User> => {
    try {
      const response = await api.get(`/users/${id}`);
      return User.fromJson(response.data);
    } catch (error) {
      console.error(`Error fetching user with id ${id}:`, error);
      throw error;
    }
  },
  
  // Create a new user
  create: async (userData: CreateUserData): Promise<User> => {
    try {
      const response = await api.post('/users', userData);
      return User.fromJson(response.data);
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  },
  
  // Update an existing user
  update: async (id: number, userData: Partial<CreateUserData>): Promise<User> => {
    try {
      const response = await api.put(`/users/${id}`, userData);
      return User.fromJson(response.data);
    } catch (error) {
      console.error(`Error updating user with id ${id}:`, error);
      throw error;
    }
  },
  
  // Delete a user
  delete: async (id: number): Promise<boolean> => {
    try {
      await api.delete(`/users/${id}`);
      return true;
    } catch (error) {
      console.error(`Error deleting user with id ${id}:`, error);
      throw error;
    }
  }
};

export default userService;