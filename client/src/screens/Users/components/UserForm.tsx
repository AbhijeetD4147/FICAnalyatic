import { useState, useEffect } from 'react';
import type { CreateUserData } from '../../../models/User';

type UserFormProps = {
  initialData?: CreateUserData;
  editMode: boolean;
  onSubmit: (data: CreateUserData) => void;
  onCancel?: () => void;
};

const UserForm = ({ initialData, editMode, onSubmit, onCancel }: UserFormProps) => {
  const [formData, setFormData] = useState<CreateUserData>({
    name: '',
    email: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    if (!editMode) {
      setFormData({ name: '', email: '' });
    }
  };

  return (
    <div className="form-container">
      <h2>{editMode ? 'Edit User' : 'Add New User'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="button-group">
          <button type="submit">{editMode ? 'Update' : 'Add'} User</button>
          {editMode && onCancel && (
            <button type="button" onClick={onCancel} className="cancel-button">
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default UserForm;