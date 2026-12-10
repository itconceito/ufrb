import { Link } from 'react-router-dom';

export default function UserCard({ user }) {
  return (
    <div className="card user-card">
      <div className="avatar large">{user.name.charAt(0)}</div>
      <h3>{user.name}</h3>
      <p className="username">@{user.username}</p>
      <p className="user-meta">{user.email}</p>
      <p className="user-meta">{user.company?.name}</p>
      <Link to={`/perfil/${user.id}`} className="btn-primary">
        Ver Perfil
      </Link>
    </div>
  );
}