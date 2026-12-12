import { useState, useEffect } from 'react';
import Header from './components/Header';
import Objective from './components/Objective';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import ContactForm from './components/ContactForm';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 7 && hour < 21) {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-100 dark:bg-slate-950 py-10 px-4 transition-colors">
        <div className="max-w-3xl mx-auto space-y-6">
          <Header theme={theme} toggleTheme={toggleTheme} />
          <main className="space-y-6">
            <Objective />
            <Education />
            <Experience />
            <Skills />
            <Reviews />
          </main>
          <Footer />
        </div>
        <ContactForm />
      </div>
    </div>
  );
}

export default App;