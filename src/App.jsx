import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css'; 

function App() {
  const [isDark, setIsDark] = useState(false);

  // Efeito para alternar a classe 'dark' no body, mantendo a lógica do seu CSS original
  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <>
      <div className="blob one"></div>
      <div className="blob two"></div>

      <Header isDark={isDark} toggleTheme={toggleTheme} />
      
      <main>
        <About />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;