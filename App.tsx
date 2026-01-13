
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Archive from './pages/Archive';
import Projects from './pages/Projects';
import Media from './pages/Media';
import About from './pages/About';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

// Inner component to handle keyboard shortcuts within the Router context
const GlobalShortcuts: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Shortcut: Ctrl + Shift + A (Access)
      if (e.shiftKey && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        navigate('/admin');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  return null;
};

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <Router>
      <GlobalShortcuts />
      <div className="min-h-screen flex flex-col relative transition-colors duration-500">
        <Navbar isDarkMode={isDarkMode} onToggleTheme={toggleTheme} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/archive" element={<Archive />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/media" element={<Media />} />
            <Route path="/about" element={<About />} />
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Routes>
        </main>
        
        <footer className="py-12 px-6 border-t border-stone-100 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900/50 transition-colors duration-500">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center text-stone-400 text-[10px] uppercase tracking-[0.2em] font-bold">
            <div>SHAMILIYAH ARCHIVE // VERSION 1.1.2</div>
            <div className="mt-4 md:mt-0 flex items-center space-x-6">
              <span>EST. 2024 // SYSTEM_STATUS: OPERATIONAL</span>
            </div>
          </div>
        </footer>

        {/* Secret Entrance: Slightly larger hit area (8x8), invisible, with alias cursor on hover */}
        <Link 
          to="/admin" 
          className="fixed bottom-0 right-0 w-4 h-4 opacity-0 hover:opacity-[0.02] bg-stone-900 dark:bg-stone-50 cursor-help z-[9999]"
          title="Administrative Protocol"
        />
      </div>
    </Router>
  );
};

export default App;
