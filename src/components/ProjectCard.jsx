import React from 'react';

const ProjectCard = ({ img, titulo, link }) => {
  return (
    <div className="glass-panel p-card">
      <img src={img} alt={titulo} />
      <h3>{titulo}</h3>
      <a href={link}>Ver GitHub</a>
    </div>
  );
};

export default ProjectCard;