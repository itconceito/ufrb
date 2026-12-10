import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SocialProvider } from './context/SocialContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Feed from './pages/Feed';
import CreatePost from './pages/CreatePost';
import UsersList from './pages/UsersList';
import UserProfile from './pages/UserProfile';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <SocialProvider>
      <BrowserRouter>
        <div className="app-layout">
          <Navbar />
          <main className="container main-content">
            <Routes>
              <Route path="/" element={<Feed />} />
              <Route path="/criar" element={<CreatePost />} />
              <Route path="/usuarios" element={<UsersList />} />
              <Route path="/perfil/:id" element={<UserProfile />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </SocialProvider>
  );
}