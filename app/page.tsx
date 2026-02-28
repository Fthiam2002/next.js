'use client';
import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { 
  FaDesktop, FaServer, FaPalette, FaCode, 
  FaGithub, FaLinkedin, FaEnvelope, FaUser, FaFileAlt 
} from 'react-icons/fa';

export default function Portfolio() {
  const [theme, setTheme] = useState('light');
  
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-bs-theme', newTheme);
  };

  return (
    <div style={{ transition: '0.3s' }}>
      {/* 1. NAVIGATION */}
      <nav className="navbar navbar-expand-lg border-bottom sticky-top bg-body-tertiary">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">NFT.</a>
          <div className="d-flex align-items-center gap-3">
            <a className="nav-link" href="#apropos">À propos</a>
            <a className="nav-link" href="#projets">Projets</a>
            <a className="nav-link" href="#competences">Compétences</a>
            <a className="nav-link" href="#contact">Contact</a>
            <button className="btn btn-sm btn-outline-secondary" onClick={toggleTheme}>
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
          </div>
        </div>
      </nav>

      {/* 2. À PROPOS */}
      <section id="apropos" className="container py-5 text-center">
        <img src="/profil.jpeg" className="rounded-circle mb-4 shadow" width="150" height="150" style={{objectFit: 'cover'}} alt="Ndeye Fady Thiam" />
        <h1 className="fw-bold">Ndeye Fady Thiam</h1>
        <h4 className="text-muted mb-3">Développeuse Full Stack</h4>
        
        <div className="d-flex justify-content-center gap-3 mb-4">
          <FaGithub size={24} />
          <FaLinkedin size={24} />
          <FaEnvelope size={24} />
        </div>
        
        <div className="mx-auto mb-4" style={{ maxWidth: '600px' }}>
          <p>Je suis une développeuse full-stack passionnée avec de l'expérience dans la création d'applications web. Je suis spécialisée dans les technologies JavaScript et j'ai une solide base dans la création d'applications web réactives, accessibles et performantes.</p>
        </div>
        
        <div className="d-flex justify-content-center gap-2">
          <button className="btn btn-dark d-flex align-items-center"><FaUser className="me-2" /> CONTACTEZ-MOI</button>
          <button className="btn btn-outline-secondary d-flex align-items-center"><FaFileAlt className="me-2" /> TÉLÉCHARGER LE CV</button>
        </div>
      </section>

      {/* 3. PROJETS */}
      <section id="projets" className="container py-5">
        <h2 className="text-center mb-5">Mes Projets</h2>
        <div className="row g-4">
          {[
            { img: "/projet1.jpg", title: "Plateforme E-commerce", desc: "Plateforme construite avec React, Node.js et MongoDB." },
            { img: "/projet2.jpg", title: "Gestion de tâches", desc: "Outil de productivité pour collaboration en équipe." },
            { img: "/projet3.jpg", title: "Tableau de bord météo", desc: "Affichage des données météo via une API tierce." }
          ].map((p, i) => (
            <div className="col-md-4" key={i}>
              <div className="card h-100 shadow-sm">
                <img src={p.img} className="card-img-top" alt={p.title} style={{height: '200px', objectFit: 'cover'}} />
                <div className="card-body">
                  <h5 className="card-title">{p.title}</h5>
                  <p className="card-text text-muted">{p.desc}</p>
                  <button className="btn btn-outline-dark btn-sm me-2">Code</button>
                  <button className="btn btn-primary btn-sm">Démo</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. COMPÉTENCES */}
      <section id="competences" className="container py-5">
        <h2 className="text-center mb-5">Compétences et expertise</h2>
        <div className="row g-4">
          {[
            { icon: FaDesktop, title: "Développement frontend", items: ["Réagir", "JavaScript", "TypeScript", "HTML/CSS"] },
            { icon: FaServer, title: "Développement backend", items: ["Node.js", "Express", "Python", "Java"] },
            { icon: FaPalette, title: "Conception UI/UX", items: ["Figma", "Adobe XD", "Conception réactive"] },
            { icon: FaCode, title: "Autres", items: ["Git", "Docker", "AWS", "Essais"] }
          ].map((cat, i) => (
            <div className="col-md-6" key={i}>
              <div className="card p-4 h-100 shadow-sm">
                <div className="d-flex align-items-center mb-3">
                  <cat.icon size={24} className="me-3" />
                  <h5 className="mb-0">{cat.title}</h5>
                </div>
                <ul className="text-muted mb-0">{cat.items.map(item => <li key={item}>{item}</li>)}</ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CONTACT */}
      <section id="contact" className="container py-5 text-center">
        <h2>Contactez-nous</h2>
        <p className="lead mb-4">Je suis actuellement ouverte à de nouvelles opportunités. N'hésitez pas à me contacter !</p>
        <a href="mailto:email@exemple.com" className="btn btn-dark btn-lg mb-4">ENVOYER UN E-MAIL</a>
        <p>Ou connectez-vous avec moi sur les réseaux sociaux :</p>
        <div className="d-flex justify-content-center gap-3">
          <FaGithub size={30} />
          <FaLinkedin size={30} />
        </div>
      </section>

      {/* 6. FOOTER */}
      <footer className="bg-dark text-light py-4 mt-5">
        <div className="container text-center">
          <p className="mb-1">© Ndeye Fady Thiam 2026. Tous droits réservés.</p>
          <p className="small text-white-50">Conçu et construit par ♥ Ndeye Fady Thiam</p>
        </div>
      </footer>
    </div>
  );
}
