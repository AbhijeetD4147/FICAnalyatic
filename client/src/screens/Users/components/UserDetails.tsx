import { User } from '../../../models/User';

type UserDetailsProps = {
  user?: User;
  onClose: () => void;
};

const UserDetails = ({ user, onClose }: UserDetailsProps) => {
  if (!user) return <p>User not found</p>;

  return (
    <div className="user-details">
      <h2>User Details</h2>
      <div className="detail-item">
        <strong>ID:</strong> {user.id}
      </div>
      <div className="detail-item">
        <strong>Name:</strong> {user.name}
      </div>
      <div className="detail-item">
        <strong>Email:</strong> {user.email}
      </div>
      {user.createdAt && (
        <div className="detail-item">
          <strong>Created:</strong> {new Date(user.createdAt).toLocaleString()}
        </div>
      )}
      {user.updatedAt && (
        <div className="detail-item">
          <strong>Updated:</strong> {new Date(user.updatedAt).toLocaleString()}
        </div>
      )}
      <button onClick={onClose} className="close-button">Close</button>
    </div>
  );
};

export default UserDetails;