import { useParams, Link } from 'react-router-dom';
import { useSocial } from '../context/SocialContext';
import PostCard from '../components/PostCard';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

export default function UserProfile() {
  const { id } = useParams();
  const { users, posts, loading, error } = useSocial();

  if (loading) return <Loading message="Carregando perfil..." />;
  if (error) return <ErrorMessage message={error} />;

  const user = users.find((u) => u.id === Number(id));
  if (!user) {
    return (
      <div className="status-box">
        <h2>Usuário não encontrado</h2>
        <Link to="/usuarios" className="btn-primary">Voltar para Usuários</Link>
      </div>
    );
  }

  const userPosts = posts.filter((p) => p.userId === user.id);

  return (
    <section>
      <div className="card profile-header">
        <div className="avatar large">{user.name.charAt(0)}</div>
        <div>
          <h1>{user.name}</h1>
          <p className="username">@{user.username}</p>
          <p>📧 {user.email} | 🌐 {user.website}</p>
          <p>🏢 {user.company?.name} — 📍 {user.address?.city}</p>
        </div>
      </div>

      <h2 className="section-subtitle">Publicações de {user.name} ({userPosts.length})</h2>
      <div className="feed-list">
        {userPosts.map((post) => (
          <PostCard key={post.id} post={post} author={user} />
        ))}
      </div>
    </section>
  );
}