import { ArrowRight, Mail, Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Hero() {
  const technologies = [
    { name: 'Python', color: '#3776AB', bg: 'rgba(55, 118, 171, 0.1)' },
    { name: 'Django', color: '#092E20', bg: 'rgba(9, 46, 32, 0.1)' },
    { name: 'React', color: '#61DAFB', bg: 'rgba(97, 218, 251, 0.1)' },
    { name: 'SQL', color: '#00758F', bg: 'rgba(0, 117, 143, 0.1)' },
    { name: 'PostgreSQL', color: '#4169E1', bg: 'rgba(65, 105, 225, 0.1)' },
    { name: 'Power BI', color: '#F2C811', bg: 'rgba(242, 200, 17, 0.1)' }
  ];

  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            Disponível para novas oportunidades
          </div>
          
          <h1 className="hero-title">
            Olá, sou a <br />
            <span className="gradient-text">Beatriz Tavares</span>
          </h1>
          
          <h2 className="hero-subtitle">
            Desenvolvedora em formação & Estudante de Ciência da Computação
          </h2>
          
          <p className="hero-description">
            Foco em Análise de Sistemas, desenvolvimento web e criação de soluções tecnológicas eficientes para desafios reais.
          </p>

          <div className="tech-stack-container">
            <h3 className="tech-stack-title">Principais Tecnologias</h3>
            <div className="tech-grid">
              {technologies.map((tech) => (
                <div 
                  key={tech.name} 
                  className="tech-tag"
                  style={{ 
                    '--tech-color': tech.color,
                    '--tech-bg': tech.bg
                  }}
                >
                  <span className="tech-dot"></span>
                  {tech.name}
                </div>
              ))}
            </div>
          </div>

          <div className="hero-actions">
            <a href="#projects" className="gradient-btn">
              Ver Meus Projetos <ArrowRight size={18} />
            </a>
            <a href="#contact" className="outline-btn">
              Fale Comigo
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/BiahTavares" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GithubIcon size={20} />
            </a>
            <a href="https://www.linkedin.com/in/beatriz-tavares-a84763301" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedinIcon size={20} />
            </a>
            <a 
              href="mailto:tavaresbeatriz650@gmail.com" 
              onClick={(e) => {
                const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
                if (!isMobile) {
                  e.preventDefault();
                  window.open("https://mail.google.com/mail/?view=cm&fs=1&to=tavaresbeatriz650@gmail.com", "_blank");
                }
              }}
              aria-label="E-mail"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Mockup de código interativo no lado direito */}
        <div className="hero-visual">
          <div className="code-mockup glass-panel">
            <div className="mockup-header">
              <div className="mockup-dots">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
              </div>
              <div className="mockup-title">
                <Terminal size={14} /> beatriz_tavares.py
              </div>
            </div>
            <div className="mockup-body">
              <pre>
                <code>
<span className="code-keyword">class</span> <span className="code-class">Desenvolvedora</span>:
    <span className="code-keyword">def</span> <span className="code-func">__init__</span>(<span className="code-self">self</span>):
        <span className="code-self">self</span>.nome = <span className="code-string">"Beatriz Tavares"</span>
        <span className="code-self">self</span>.funcao = <span className="code-string">"Estudante de Ciência da Computação"</span>
        <span className="code-self">self</span>.foco = [<span className="code-string">"Análise de Sistemas"</span>, <span className="code-string">"Web Dev"</span>]
        <span className="code-self">self</span>.objetivo = <span className="code-string">"Criar soluções eficientes"</span>

    <span className="code-keyword">def</span> <span className="code-func">obter_habilidades</span>(<span className="code-self">self</span>):
        <span className="code-keyword">return</span> {"{"}
            <span className="code-string">"Backend"</span>: [<span className="code-string">"Python"</span>, <span className="code-string">"Django"</span>, <span className="code-string">"SQL"</span>],
            <span className="code-string">"Frontend"</span>: [<span className="code-string">"React"</span>, <span className="code-string">"Vanilla CSS"</span>],
            <span className="code-string">"Data"</span>: [<span className="code-string">"PostgreSQL"</span>, <span className="code-string">"Power BI"</span>]
        {"}"}

<span className="code-comment"># Instanciando perfil...</span>
beatriz = <span className="code-func">Desenvolvedora</span>()
<span className="code-keyword">print</span>(f<span className="code-string">"Desenvolvendo soluções com foco e paixão..."</span>)
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
