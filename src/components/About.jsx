import { Briefcase, Code, BarChart3, Layers } from 'lucide-react';

export default function About() {
  const pillars = [
    {
      icon: <Briefcase className="pillar-icon text-purple" size={24} />,
      title: 'Administrativo',
      description: 'Experiência organizacional atuando como Jovem Aprendiz, aprimorando comunicação corporativa, fluxos de processos e gestão interna.'
    },
    {
      icon: <Code className="pillar-icon text-cyan" size={24} />,
      title: 'Desenvolvimento',
      description: 'Construção de aplicações modernas com React, Python e Django no estágio voluntário, transformando requisitos em código limpo.'
    },
    {
      icon: <BarChart3 className="pillar-icon text-rose" size={24} />,
      title: 'Análise de Sistemas',
      description: 'Capacidade de mapear necessidades de negócios, modelar bancos de dados em SQL/PostgreSQL e criar dashboards visuais com Power BI.'
    },
    {
      icon: <Layers className="pillar-icon text-purple-light" size={24} />,
      title: 'Organização',
      description: 'Estruturação metódica de tarefas, controle de chamados e foco em otimizar processos para garantir entregas eficientes.'
    }
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="section-title">Sobre Mim</h2>
        
        <div className="about-content">
          <div className="about-text-panel glass-panel">
            <p className="about-lead">
              Unindo conhecimentos técnicos e visão organizacional para construir soluções eficientes.
            </p>
            <p className="about-description">
              Atualmente, atuo como <strong>Jovem Aprendiz Administrativo</strong> e realizo <strong>estágio voluntário como desenvolvedora</strong>. Essa combinação única me permite trazer a disciplina, organização e o entendimento de processos administrativos do mundo corporativo diretamente para o ciclo de desenvolvimento de software, criando sistemas focados no usuário e alinhados com os objetivos do negócio.
            </p>
          </div>

          <div className="about-pillars-grid">
            {pillars.map((pillar, index) => (
              <div key={index} className="pillar-card glass-panel">
                <div className="pillar-header">
                  <div className="pillar-icon-wrapper">
                    {pillar.icon}
                  </div>
                  <h3 className="pillar-title">{pillar.title}</h3>
                </div>
                <p className="pillar-description">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
