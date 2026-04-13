import React from 'react';
import ProjectCard from './ProjectCard';
import projetoImg from '../assets/projeto.png'; // Ajuste o caminho da imagem

// Array de dados transferido do seu script.js
const data = [
  {
    id: 1, // Adicionado ID para a chave (key) do React
    img: projetoImg,
    titulo: 'Meu Portfólio',
    link: 'https://github.com/SoraiaSilva-tsi/meu-portfolio'
  },
  {
    id: 2,
    img: projetoImg,
    titulo: 'Meu Portfólio React',
    link: 'https://github.com/SoraiaSilva-tsi/meu-portfolio-react'
  }
];

const Projects = () => {
  return (
    <section id="projetos">
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Meus Projetos</h2>
      <div className="cards-wrapper" id="render-projetos">
        {data.map(item => (
          <ProjectCard 
            key={item.id} 
            img={item.img} 
            titulo={item.titulo} 
            link={item.link} 
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;
