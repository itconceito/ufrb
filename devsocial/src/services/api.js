const BASE_URL = 'https://jsonplaceholder.typicode.com';

export async function fetchInitialData() {
  const [postsRes, usersRes, commentsRes] = await Promise.all([
    fetch(`${BASE_URL}/posts?_limit=20`),
    fetch(`${BASE_URL}/users`),
    fetch(`${BASE_URL}/comments?_limit=40`),
  ]);

  if (!postsRes.ok || !usersRes.ok || !commentsRes.ok) {
    throw new Error('Falha ao carregar dados da API.');
  }

  const [posts, users, comments] = await Promise.all([
    postsRes.json(),
    usersRes.json(),
    commentsRes.json(),
  ]);

  return { posts, users, comments };
}