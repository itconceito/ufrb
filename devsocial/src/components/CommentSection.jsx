import { useState } from 'react';
import { useSocial } from '../context/SocialContext';

export default function CommentSection({ postId }) {
  const { comments, addComment } = useSocial();
  const [text, setText] = useState('');

  const postComments = comments.filter((c) => c.postId === postId);

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    addComment(postId, text.trim());
    setText('');
  }

  return (
    <div className="comments-box">
      <h4>Comentários ({postComments.length})</h4>
      <ul className="comments-list">
        {postComments.map((c) => (
          <li key={c.id} className="comment-item">
            <strong>{c.name}:</strong> <span>{c.body}</span>
          </li>
        ))}
      </ul>
      <form onSubmit={handleSubmit} className="comment-form">
        <input
          type="text"
          placeholder="Escreva um comentário..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}