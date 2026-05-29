import { Mail, MessageSquare, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Contact() {
  const currentYear = new Date().getFullYear();

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <h2 className="section-title">Contato & Conexões</h2>
        
        <div className="contact-wrapper">
          <div className="contact-info-panel glass-panel">
            <h3 className="contact-heading">Vamos conversar?</h3>
            <p className="contact-subheading">
              Estou sempre aberta a conversar sobre desenvolvimento, análise de sistemas e novas oportunidades. Sinta-se à vontade para se conectar comigo nas redes ou enviar um e-mail!
            </p>
            
            <div className="contact-channels">
              <a 
                href="mailto:tavaresbeatriz650@gmail.com" 
                onClick={(e) => {
                  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
                  if (!isMobile) {
                    e.preventDefault();
                    window.open("https://mail.google.com/mail/?view=cm&fs=1&to=tavaresbeatriz650@gmail.com", "_blank");
                  }
                }}
                className="contact-card glass-panel"
              >
                <div className="contact-card-icon bg-rose-glow">
                  <Mail className="text-rose" size={24} />
                </div>
                <div className="contact-card-details">
                  <span className="contact-label">E-mail</span>
                  <span className="contact-value">tavaresbeatriz650@gmail.com</span>
                </div>
                <ArrowUpRight className="contact-arrow" size={16} />
              </a>

              <a href="https://www.linkedin.com/in/beatriz-tavares-a84763301" target="_blank" rel="noopener noreferrer" className="contact-card glass-panel">
                <div className="contact-card-icon bg-cyan-glow">
                  <LinkedinIcon className="text-cyan" size={24} />
                </div>
                <div className="contact-card-details">
                  <span className="contact-label">LinkedIn</span>
                  <span className="contact-value">in/beatriz-tavares</span>
                </div>
                <ArrowUpRight className="contact-arrow" size={16} />
              </a>
            </div>
          </div>

          <div className="contact-github-panel glass-panel">
            <div className="github-accent-light"></div>
            <div className="github-header">
              <GithubIcon size={40} className="github-logo" />
              <div>
                <h3 className="github-title">Beatriz Tavares no GitHub</h3>
                <p className="github-subtitle">Veja meus repositórios e código fonte</p>
              </div>
            </div>
            
            <p className="github-description">
              No meu perfil do GitHub você encontrará os repositórios dos projetos citados aqui, além de outros experimentos de código em Python, Django, SQL e React. Todo o meu progresso acadêmico e de estágio voluntário é compartilhado publicamente.
            </p>

            <a 
              href="https://github.com/Biahtavares" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="gradient-btn github-btn"
            >
              Visitar GitHub <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        <footer className="footer">
          <p className="footer-text">
            © {currentYear} • Desenvolvido com React, Vanilla CSS e muito 💜 por Beatriz Tavares
          </p>
        </footer>
      </div>
    </section>
  );
}
