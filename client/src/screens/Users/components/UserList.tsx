import { User } from '../../../models/User';

type UserListProps = {
  users: User[];
  loading: boolean;
  error: string | null;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
  onView: (id: number) => void;
};

const UserList = ({ users, loading, error, onEdit, onDelete, onView }: UserListProps) => {
  return (
    <div className="user-list">
      <h2>Users</h2>
      {loading && <p>Loading...</p>}
      {error && <p className="error">Error: {error}</p>}
      
      {!loading && !error && (
        users.length === 0 ? (
          <p>No users found</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <button 
                      onClick={() => onEdit(user.id)} 
                      className="edit-button"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => onDelete(user.id)} 
                      className="delete-button"
                    >
                      Delete
                    </button>
                    <button 
                      onClick={() => onView(user.id)} 
                      className="view-button"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )
      )}
    </div>
  );
};

export default UserList;