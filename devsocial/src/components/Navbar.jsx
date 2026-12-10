import { NavLink } from 'react-router-dom';
import { useSocial } from '../context/SocialContext';

export default function Navbar() {
  const { currentUserId } = useSocial();

  return (
    <header className="navbar">
      <div className="container nav-content">
        <NavLink to="/" className="logo">DevSocial UFRB</NavLink>
        <nav className="nav-links">
          <NavLink to="/" end>Feed</NavLink>
          <NavLink to="/criar">Novo Post</NavLink>
          <NavLink to="/usuarios">Usuários</NavLink>
          <NavLink to={`/perfil/${currentUserId}`}>Meu Perfil</NavLink>
        </nav>
      </div>
    </header>
  );
}