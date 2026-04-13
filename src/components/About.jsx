import React from 'react';
import perfilImg from '../assets/perfil.jpeg'; // Ajuste o caminho da imagem conforme necessário

const About = () => {
  return (
    <section id="sobre" className="glass-panel">
      <img src={perfilImg} alt="Soraia Perfil" />
      <h1>Olá, eu sou Raimunda Soraia</h1>
      <p style={{ marginTop: '10px' }}>
        Formada em Licenciatura em História, graduanda do curso de tecnologia em sistemas para Internet e funcionária pública, buscando sempre alcançar um novo patamar!
      </p>
    </section>
  );
};

export default About;