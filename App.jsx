import { useMemo, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Category from './pages/Category.jsx';
import Article from './pages/Article.jsx';
import Auth from './pages/Auth.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import Profile from './pages/Profile.jsx';
import Contact from './pages/Contact.jsx';


function App() {
  const [darkMode, setDarkMode] = useState(false);
  const themeClass = useMemo(() => (darkMode ? 'theme-dark' : 'theme-light'), [darkMode]);

  return (
    <div className={themeClass}>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <main className="app-shell">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category/:slug" element={<Category />} />
          <Route path="/article/:id" element={<Article />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
