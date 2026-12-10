import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSocial } from '../context/SocialContext';

export default function CreatePost() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const { addPost } = useSocial();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    addPost({ title: title.trim(), body: body.trim() });
    navigate('/');
  }

  return (
    <section className="card form-card">
      <h1>Criar Nova Publicação</h1>
      <form onSubmit={handleSubmit} className="post-form">
        <label>
          Título
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Sobre o que você quer falar?"
            required
          />
        </label>

        <label>
          Conteúdo
          <textarea
            rows="5"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Escreva sua mensagem..."
            required
          />
        </label>

        <div className="form-actions">
          <button type="button" className="btn-secondary" onClick={() => navigate('/')}>
            Cancelar
          </button>
          <button type="submit" className="btn-primary">
            Publicar
          </button>
        </div>
      </form>
    </section>
  );
}