import { createContext, useState, useContext, type ReactNode } from 'react';
import userService from '../api/services/userService';
import { User, type CreateUserData } from '../models/User';

type UserContextType = {
  users: User[];
  loading: boolean;
  error: string | null;
  fetchUsers: () => Promise<void>;
  addUser: (userData: CreateUserData) => Promise<void>;
  updateUser: (id: number, userData: Partial<CreateUserData>) => Promise<void>;
  deleteUser: (id: number) => Promise<void>;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await userService.getAll();
      setUsers(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while fetching users');
    } finally {
      setLoading(false);
    }
  };

  const addUser = async (userData: CreateUserData) => {
    try {
      // Validate user data before sending to API
      const tempUser = new User({ id: 0, ...userData });
      const validation = tempUser.validate();
      
      if (!validation.isValid) {
        setError(validation.errors.join(', '));
        return;
      }
      
      const newUser = await userService.create(userData);
      setUsers(prevUsers => [...prevUsers, newUser]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while adding a user');
    }
  };

  const updateUser = async (id: number, userData: Partial<CreateUserData>) => {
    try {
      const updatedUser = await userService.update(id, userData);
      setUsers(prevUsers => 
        prevUsers.map(user => user.id === id ? updatedUser : user)
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while updating the user');
    }
  };

  const deleteUser = async (id: number) => {
    try {
      await userService.delete(id);
      setUsers(prevUsers => prevUsers.filter(user => user.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while deleting the user');
    }
  };

  return (
    <UserContext.Provider value={{ 
      users, 
      loading, 
      error, 
      fetchUsers, 
      addUser,
      updateUser,
      deleteUser
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUsers = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUsers must be used within a UserProvider');
  }
  return context;
};