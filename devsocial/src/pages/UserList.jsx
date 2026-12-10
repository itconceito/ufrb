import { useState } from 'react';
import { useSocial } from '../context/SocialContext';
import UserCard from '../components/UserCard';
import SearchBar from '../components/SearchBar';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

export default function UsersList() {
  const { users, loading, error } = useSocial();
  const [search, setSearch] = useState('');

  if (loading) return <Loading message="Carregando usuários..." />;
  if (error) return <ErrorMessage message={error} />;

  const filteredUsers = users.filter((u) => {
    const term = search.toLowerCase();
    return (
      u.name.toLowerCase().includes(term) ||
      u.username.toLowerCase().includes(term) ||
      u.email.toLowerCase().includes(term)
    );
  });

  return (
    <section>
      <div className="page-header">
        <h1>Comunidade ({filteredUsers.length})</h1>
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Buscar usuário por nome ou @username..."
        />
      </div>

      <div className="users-grid">
        {filteredUsers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </section>
  );
}