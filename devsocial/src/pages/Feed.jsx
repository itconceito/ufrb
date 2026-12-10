import { useState } from 'react';
import { useSocial } from '../context/SocialContext';
import PostCard from '../components/PostCard';
import SearchBar from '../components/SearchBar';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

export default function Feed() {
  const { posts, users, loading, error } = useSocial();
  const [search, setSearch] = useState('');

  if (loading) return <Loading message="Carregando feed..." />;
  if (error) return <ErrorMessage message={error} />;

  const filteredPosts = posts.filter((post) => {
    const author = users.find((u) => u.id === post.userId);
    const term = search.toLowerCase();
    return (
      post.title.toLowerCase().includes(term) ||
      post.body.toLowerCase().includes(term) ||
      author?.name.toLowerCase().includes(term)
    );
  });

  return (
    <section>
      <div className="page-header">
        <h1>Feed de Publicações</h1>
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Buscar posts por título, conteúdo ou autor..."
        />
      </div>

      {filteredPosts.length === 0 ? (
        <p className="empty-state">Nenhuma publicação encontrada.</p>
      ) : (
        <div className="feed-list">
          {filteredPosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              author={users.find((u) => u.id === post.userId)}
            />
          ))}
        </div>
      )}
    </section>
  );
}