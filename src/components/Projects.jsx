import { ExternalLink, AlertCircle, CheckCircle2, Award } from 'lucide-react';
import { GithubIcon } from './Icons';
import ticketSystemImg from '../assets/ticket_system_ui.png';

export default function Projects() {
  const projectsList = [
    {
      id: 'ticket-system',
      name: 'Sistema de Controle de Chamados',
      tagline: 'Projeto Principal • Full Stack',
      image: ticketSystemImg,
      problem: 'Dificuldade e lentidão em organizar, categorizar e acompanhar solicitações de suporte interno em equipes administrativas.',
      solution: 'Uma plataforma web completa para criação, atribuição e acompanhamento em tempo real do status de chamados de suporte técnico.',
      technologies: ['Django', 'React', 'PostgreSQL', 'API REST', 'JWT', 'CSS Vanilla'],
      accomplishments: [
        'Modelagem e criação do banco de dados relacional PostgreSQL para controle de relacionamentos.',
        'Desenvolvimento de APIs RESTful estruturadas em Django REST Framework com autenticação JWT segura.',
        'Construção de interface frontend SPA responsiva e interativa usando React.',
        'Implementação de dashboard analítico integrado para acompanhamento do tempo médio de atendimento e status dos chamados.'
      ],
      github: 'https://github.com/BeatrizTavares/sistema-controle-chamados',
      demo: '#'
    },
    {
      id: 'data-analytics',
      name: 'Dashboard de Otimização de Processos Administrativos',
      tagline: 'Análise de Dados • BI',
      image: '', // Deixaremos vazio ou geraremos outra imagem se necessário, ou trataremos com layout CSS elegante de estatísticas
      problem: 'Falta de visibilidade clara sobre o volume de processos administrativos pendentes e ineficiências na alocação de tarefas.',
      solution: 'Dashboard interativo com indicadores de performance (KPIs) conectando dados de planilhas e PostgreSQL para visualização em tempo real de gargalos.',
      technologies: ['Power BI', 'SQL', 'PostgreSQL', 'Python', 'Pandas'],
      accomplishments: [
        'Extração e limpeza de dados de fontes híbridas usando scripts Python (Pandas).',
        'Modelagem de banco de dados relacional (Star Schema) e escrita de queries SQL complexas para agregações.',
        'Criação de visualizações de dados dinâmicas no Power BI com fórmulas DAX avançadas.',
        'Redução do tempo médio de análise de relatórios em 40% na divisão administrativa.'
      ],
      github: 'https://github.com/BeatrizTavares/dashboard-processos-adm',
      demo: '#'
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">Projetos em Destaque</h2>
        
        <div className="projects-grid">
          {projectsList.map((project) => (
            <div key={project.id} className="project-card glass-panel">
              <div className="project-image-wrapper">
                {project.image ? (
                  <img src={project.image} alt={project.name} className="project-image" />
                ) : (
                  <div className="project-image-placeholder">
                    <div className="placeholder-content">
                      <Award className="placeholder-icon" size={48} />
                      <span>Dashboard & BI Analytics</span>
                    </div>
                  </div>
                )}
                <span className="project-badge">{project.tagline}</span>
              </div>

              <div className="project-info">
                <h3 className="project-name">{project.name}</h3>
                
                <div className="project-details">
                  <div className="detail-item">
                    <h4 className="detail-label">
                      <AlertCircle size={16} className="text-rose" /> O Problema
                    </h4>
                    <p className="detail-text">{project.problem}</p>
                  </div>

                  <div className="detail-item">
                    <h4 className="detail-label">
                      <CheckCircle2 size={16} className="text-cyan" /> A Solução
                    </h4>
                    <p className="detail-text">{project.solution}</p>
                  </div>
                </div>

                <div className="project-accomplishments">
                  <h4 className="detail-label">O que eu fiz</h4>
                  <ul className="accomplishments-list">
                    {project.accomplishments.map((item, idx) => (
                      <li key={idx} className="accomplishment-item">
                        <span className="bullet-point"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="project-techs">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-pill">{tech}</span>
                  ))}
                </div>

                <div className="project-actions">
                  {project.github && (
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="outline-btn btn-sm"
                    >
                      <GithubIcon size={16} /> Código
                    </a>
                  )}
                  {project.demo && (
                    <a 
                      href={project.demo} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="gradient-btn btn-sm"
                    >
                      <ExternalLink size={16} /> Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
