import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSocial } from '../context/SocialContext';
import CommentSection from './CommentSection';

export default function PostCard({ post, author }) {
  const { likedIds, toggleLike, comments, currentUserId, deletePost } = useSocial();
  const [showComments, setShowComments] = useState(false);

  const isLiked = likedIds.includes(post.id);
  const isOwner = post.userId === currentUserId;
  const commentCount = comments.filter((c) => c.postId === post.id).length;

  function handleDelete() {
    if (window.confirm('Tem certeza que deseja excluir esta publicação?')) {
      deletePost(post.id);
    }
  }

  return (
    <article className="card post-card">
      <div className="post-header">
        <Link to={`/perfil/${post.userId}`} className="author-link">
          <span className="avatar">{author?.name?.charAt(0) || 'U'}</span>
          <div>
            <strong>{author?.name || 'Usuário Desconhecido'}</strong>
            <small>@{author?.username || 'user'}</small>
          </div>
        </Link>
        {post.isLocal && <span className="badge">Novo</span>}
      </div>

      <h3 className="post-title">{post.title}</h3>
      <p className="post-body">{post.body}</p>

      <div className="post-actions">
        <button
          type="button"
          className={`btn-action ${isLiked ? 'liked' : ''}`}
          onClick={() => toggleLike(post.id)}
        >
          {isLiked ? '❤️ Curtido' : '🤍 Curtir'}
        </button>
        <button
          type="button"
          className="btn-action"
          onClick={() => setShowComments((prev) => !prev)}
        >
          💬 Comentários ({commentCount})
        </button>
        {isOwner && (
          <button
            type="button"
            className="btn-action"
            onClick={handleDelete}
            style={{ marginLeft: 'auto', color: '#dc2626', borderColor: '#fecaca' }}
          >
            🗑️ Excluir
          </button>
        )}
      </div>

      {showComments && <CommentSection postId={post.id} />}
    </article>
  );
}
