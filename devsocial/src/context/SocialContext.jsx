import { createContext, useContext, useState, useEffect } from 'react';
import { fetchInitialData } from '../services/api';

const SocialContext = createContext();

export function SocialProvider({ children }) {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [comments, setComments] = useState([]);
  const [likedIds, setLikedIds] = useState(() => {
    const saved = localStorage.getItem('social_likes');
    return saved ? JSON.parse(saved) : [];
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Usuário logado simulado (ID 1 da API)
  const currentUserId = 1;

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const { posts: apiPosts, users: apiUsers, comments: apiComments } = await fetchInitialData();

        // Recupera posts criados localmente
        const localPosts = JSON.parse(localStorage.getItem('social_custom_posts') || '[]');
        const localComments = JSON.parse(localStorage.getItem('social_custom_comments') || '[]');

        setPosts([...localPosts, ...apiPosts]);
        setUsers(apiUsers);
        setComments([...localComments, ...apiComments]);
        setError(null);
      } catch (err) {
        setError(err.message || 'Erro inesperado ao conectar com o servidor.');
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Criar novo post e salvar no LocalStorage
  function addPost({ title, body }) {
    const newPost = {
      id: Date.now(),
      userId: currentUserId,
      title,
      body,
      isLocal: true,
    };

    setPosts((prev) => [newPost, ...prev]);

    const localPosts = JSON.parse(localStorage.getItem('social_custom_posts') || '[]');
    localStorage.setItem('social_custom_posts', JSON.stringify([newPost, ...localPosts]));
  }

  // Alternar curtida e salvar no LocalStorage
  function toggleLike(postId) {
    setLikedIds((prev) => {
      const updated = prev.includes(postId)
        ? prev.filter((id) => id !== postId)
        : [...prev, postId];
      localStorage.setItem('social_likes', JSON.stringify(updated));
      return updated;
    });
  }

  // Adicionar comentário e salvar no LocalStorage
  function addComment(postId, text) {
    const currentUser = users.find((u) => u.id === currentUserId);
    const newComment = {
      id: Date.now(),
      postId,
      name: currentUser ? currentUser.name : 'Usuário Local',
      email: currentUser ? currentUser.email : 'usuario@exemplo.com',
      body: text,
    };

    setComments((prev) => [...prev, newComment]);

    const localComments = JSON.parse(localStorage.getItem('social_custom_comments') || '[]');
    localStorage.setItem('social_custom_comments', JSON.stringify([...localComments, newComment]));
  }

  return (
    <SocialContext.Provider
      value={{
        posts,
        users,
        comments,
        likedIds,
        loading,
        error,
        currentUserId,
        addPost,
        toggleLike,
        addComment,
      }}
    >
      {children}
    </SocialContext.Provider>
  );
}

export const useSocial = () => useContext(SocialContext);