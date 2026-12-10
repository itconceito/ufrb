# 📱 DevSocial UFRB — Rede Social Simplificada

Aplicação web desenvolvida como **Trabalho 4 (Projeto Final com Framework JavaScript)**, implementando a **Opção 2: Rede Social Simplificada**. O projeto simula uma rede social interativa com consumo de API pública, gerenciamento de estado global, roteamento dinâmico e persistência local de dados.

🔗 **Link do Deploy:** `http://http://141.148.60.105:8085`

---

## ✨ Funcionalidades

- **Feed de Publicações:** Listagem dinâmica de posts consumidos da API pública combinados com publicações criadas localmente.
- **Criação de Posts:** Formulário dedicado para publicação de novos conteúdos, com persistência imediata no `localStorage`.
- **Interações (Curtidas e Comentários):** Possibilidade de curtir/descurtir publicações e adicionar comentários em tempo real, salvos localmente no navegador.
- **Busca Inteligente:** Filtro instantâneo no feed (por título, conteúdo ou autor) e na listagem de usuários (por nome, `@username` ou e-mail).
- **Perfis de Usuários:** Páginas individuais (`/perfil/:id`) exibindo dados cadastrais e todas as publicações de cada usuário.
- **Comunidade:** Diretório completo dos usuários cadastrados.
- **Tratamento de Estados e Rotas:** Indicadores de carregamento (*loading*), mensagens de erro em caso de falha na API e página `404` para rotas inexistentes.
- **Design Responsivo:** Interface adaptável para dispositivos móveis, tablets e desktops.

---

## 🛠️ Tecnologias Utilizadas

- **[React 18](https://react.dev/)** — Biblioteca principal para construção da interface baseada em componentes.
- **[Vite](https://vitejs.dev/)** — Ferramenta de build e servidor de desenvolvimento.
- **[React Router DOM](https://reactrouter.com/)** — Gerenciamento de rotas SPA, navegação e parâmetros dinâmicos (`/perfil/:id`).
- **Context API & Hooks (`useState`, `useEffect`, `useContext`)** — Gerenciamento de estado global e ciclo de vida.
- **CSS3 (Custom Properties, Flexbox e Grid)** — Estilização responsiva sem dependências externas.
- **[JSONPlaceholder API](https://jsonplaceholder.typicode.com/)** — API REST pública utilizada para carregar posts, usuários e comentários iniciais (`/posts`, `/users` e `/comments`).
- **Web Storage API (`localStorage`)** — Persistência local de novos posts, curtidas e comentários.
- **Nginx & Linux (Oracle Cloud VPS)** — Servidor web utilizado para hospedagem do build de produção.

---

## 📂 Estrutura do Projeto

```text
devsocial/
├── screenshots/             # Capturas de tela da aplicação
├── src/
│   ├── components/          # 8 componentes reutilizáveis
│   │   ├── CommentSection.jsx
│   │   ├── ErrorMessage.jsx
│   │   ├── Footer.jsx
│   │   ├── Loading.jsx
│   │   ├── Navbar.jsx
│   │   ├── PostCard.jsx
│   │   ├── SearchBar.jsx
│   │   └── UserCard.jsx
│   ├── context/             # Estado global da aplicação
│   │   └── SocialContext.jsx
│   ├── pages/               # 5 páginas / rotas principais
│   │   ├── CreatePost.jsx
│   │   ├── Feed.jsx
│   │   ├── NotFound.jsx
│   │   ├── UserProfile.jsx
│   │   └── UsersList.jsx
│   ├── services/            # Integração com API externa
│   │   └── api.js
│   ├── App.jsx              # Configuração de rotas
│   ├── index.css            # Estilos globais e responsividade
│   └── main.jsx             # Ponto de entrada
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Como Executar Localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- Gerenciador de pacotes `npm`

### Passo a passo

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/itconceito/ufbr/devsocial.git
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd devsocial
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

5. **Acesse no navegador:**
   Abra o endereço exibido no terminal

---

## 📸 Screenshots da Aplicação


| Feed Principal | Criar Publicação |


| ![Feed](./screenshots/feed.png) | ![Novo Post](./screenshots/criar-post.png) |


| Listagem de Usuários | Perfil do Usuário |


| ![Usuários](./screenshots/usuarios.png) | ![Perfil](./screenshots/perfil.png) |

---

## 👥 Equipe

- **Marcio A Oliveira** — [GitHub](https://github.com/itconceito)
