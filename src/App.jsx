import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import AdminPage from './pages/AdminPage';
import { ServicesPage, AboutPage, FeedbackPage, ContactPage } from './pages/InfoPages';
import { INITIAL_FRAGRANCES } from './data/fragrances';
import { supabase } from './lib/supabase';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [darkMode, setDarkMode] = useState(true);
  const [fragrances, setFragrances] = useState(INITIAL_FRAGRANCES);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    if (!supabase) return;
    supabase
      .from('fragrances')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!error && Array.isArray(data) && data.length > 0) {
          setFragrances(data);
        }
      });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#faf6f0] text-[#1f140d] transition-colors duration-300 dark:bg-[#160e09] dark:text-[#f8f3ec]">
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage fragrances={fragrances} setActivePage={setActivePage} />
        )}
        {activePage === 'product' && <ShopPage fragrances={fragrances} />}
        {activePage === 'services' && <ServicesPage />}
        {activePage === 'about' && <AboutPage />}
        {activePage === 'feedback' && <FeedbackPage />}
        {activePage === 'contact' && <ContactPage />}
        {activePage === 'admin' && (
          <AdminPage
            fragrances={fragrances}
            onFragranceAdded={(item) => setFragrances((prev) => [item, ...prev])}
            onFragranceDeleted={(id) =>
              setFragrances((prev) => prev.filter((item) => item.id !== id))
            }
          />
        )}
      </main>

      <Footer setActivePage={setActivePage} />
      <CartDrawer />
    </div>
  );
}