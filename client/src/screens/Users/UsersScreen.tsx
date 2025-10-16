import { useState, useEffect } from 'react';
import { useUsers } from '../../contexts/UserContext';
import type { CreateUserData } from '../../models/User';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import UserDetails from './components/UserDetails';

const UsersScreen = () => {
  const { users, loading, error, fetchUsers, addUser, updateUser, deleteUser } = useUsers();
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<number | null>(null);
  const [formData, setFormData] = useState<CreateUserData | undefined>(undefined);

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleEdit = (id: number) => {
    const userToEdit = users.find(user => user.id === id);
    if (userToEdit) {
      setFormData({
        name: userToEdit.name,
        email: userToEdit.email
      });
      setEditMode(true);
      setEditId(id);
    }
  };

  const handleCancel = () => {
    setFormData(undefined);
    setEditMode(false);
    setEditId(null);
  };

  const handleSubmit = (data: CreateUserData) => {
    if (editMode && editId !== null) {
      updateUser(editId, data);
      setEditMode(false);
      setEditId(null);
    } else {
      addUser(data);
    }
    setFormData(undefined);
  };

  const handleViewDetails = (id: number) => {
    setSelectedUser(id);
    setSidebarOpen(true);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className={`app-container ${sidebarOpen ? 'sidebar-open' : ''}`}>
      <div className="main-content">
        <h1>User Management</h1>
        
        <UserForm 
          initialData={formData}
          editMode={editMode}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
        
        <UserList 
          users={users}
          loading={loading}
          error={error}
          onEdit={handleEdit}
          onDelete={deleteUser}
          onView={handleViewDetails}
        />
      </div>

      {/* Sidebar */}
      <div className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <button className="close-sidebar" onClick={closeSidebar}>
          &times;
        </button>
        <div className="sidebar-content">
          {selectedUser !== null && (
            <UserDetails 
              user={users.find(user => user.id === selectedUser)} 
              onClose={closeSidebar} 
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default UsersScreen;