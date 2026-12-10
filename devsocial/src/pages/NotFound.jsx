import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="status-box">
      <h1>404</h1>
      <p>Página não encontrada.</p>
      <Link to="/" className="btn-primary">Voltar ao Feed</Link>
    </div>
  );
}