'use strict';
const projects = {
  sentinela: {
    kind: 'Plataforma web · Gestão de incidentes',
    title: 'Sentinela',
    summary: 'Central de sustentação de automações, criada para organizar o registro, o acompanhamento e o histórico de ocorrências.',
    challenge: 'Falhas distribuídas em diferentes workflows e canais dificultam a rastreabilidade, a priorização e o aprendizado com incidentes anteriores.',
    approach: 'Interface web para cadastro de ocorrências, painéis gerenciais, etapas de atendimento e validação, histórico por projeto, base de conhecimento e registro de ações. Desenvolvido em Python com persistência SQLite e interface HTML/CSS/JavaScript.',
    tags: ['Python', 'SQLite', 'HTML', 'CSS', 'JavaScript', 'Gestão de incidentes'],
    note: 'Projeto técnico apresentado de forma ilustrativa, sem publicar dados operacionais internos.'
  },
  motoflux: {
    kind: 'Dashboard · Operações · Integração Oracle',
    title: 'MotoFlux',
    summary: 'Painel web voltado à visibilidade da fila de faturamento de motocicletas e ao acompanhamento de propostas por unidade.',
    challenge: 'Dar visibilidade à fila, às propostas que exigem atenção e aos estados de sincronização com fontes de dados corporativas.',
    approach: 'Aplicação Python containerizada com Docker e gerenciada no EasyPanel. Consultas a views do Oracle NBS alimentam indicadores e alertas. A investigação de falhas de sincronização incluiu análise de logs e testes de acesso ao schema correto no Oracle.',
    tags: ['Python', 'Docker', 'Oracle NBS', 'EasyPanel', 'Logs', 'Monitoramento'],
    note: 'Demonstrações visuais deste portfólio são fictícias. Nenhum acesso ao painel operacional real é publicado.'
  },
  rpa: {
    kind: 'Automação · Integrações · Sustentação',
    title: 'RPA & integrações',
    summary: 'Atuação e iniciativas de automação de processos empresariais, com monitoramento de workflows e análise técnica de incidentes.',
    challenge: 'Manter processos automatizados disponíveis e reduzir a repetição de falhas que impactam as equipes usuárias.',
    approach: 'Acompanhamento de execuções, análise de logs, identificação de padrões de erro, suporte à correção de fluxos e integração entre aplicações e APIs. As soluções são avaliadas conforme o contexto e as políticas dos ambientes corporativos.',
    tags: ['Python', 'AutomationEdge', 'n8n', 'Power Automate', 'APIs REST', 'RPA'],
    note: 'Esta seção reúne experiência profissional e iniciativas de automação, não um produto único.'
  },
  relatorios: {
    kind: 'Análise · Observabilidade operacional',
    title: 'Indicadores de automação',
    summary: 'Consolidação de relatórios de execução e falhas para apoiar diagnósticos e a priorização de melhorias.',
    challenge: 'Transformar grandes volumes de eventos e registros de workflow em informações úteis para decisões de sustentação.',
    approach: 'Organização de dados de Request Statistics, consolidação de CSVs, classificação de motivos de falha, acompanhamento de taxas de sucesso e apresentação de evidências e prioridades em relatórios.',
    tags: ['CSV', 'Excel', 'Logs', 'KPIs', 'Análise de falhas'],
    note: 'Indicadores reais e informações sensíveis de clientes e operações não foram incluídos.'
  }
};
const dialog = document.getElementById('projectDialog');
let lastTrigger = null;
function showProject(id, trigger) {
  const project = projects[id];
  if (!project || !dialog) return;
  lastTrigger = trigger;
  const fields = {dialogKind:project.kind,dialogTitle:project.title,dialogSummary:project.summary,dialogChallenge:project.challenge,dialogApproach:project.approach,dialogNote:project.note};
  Object.entries(fields).forEach(([key,value]) => document.getElementById(key).textContent=value);
  const tags = document.getElementById('dialogTags');
  tags.replaceChildren();
  project.tags.forEach(label => {const tag=document.createElement('span'); tag.textContent=label; tags.appendChild(tag);});
  dialog.showModal();
  document.body.style.overflow='hidden';
}
document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click',()=>showProject(button.dataset.open,button)));
function closeProject() { if (dialog.open) dialog.close(); }
document.getElementById('closeDialog').addEventListener('click',closeProject);
dialog.addEventListener('click',event=>{if(event.target===dialog) closeProject();});
dialog.addEventListener('close',()=>{document.body.style.overflow='';lastTrigger?.focus();});
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
  const selected=button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(item=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active));});
  let visible=0;
  document.querySelectorAll('[data-category]').forEach(card=>{const show=selected==='todos'||card.dataset.category.split(' ').includes(selected);card.hidden=!show;if(show)visible++;});
  document.getElementById('noProjects').hidden=visible!==0;
}));
const menuToggle=document.getElementById('menuToggle');
const navLinks=document.getElementById('navLinks');
menuToggle.addEventListener('click',()=>{const open=!navLinks.classList.contains('open');navLinks.classList.toggle('open',open);menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Fechar navegação':'Abrir navegação');});
navLinks.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{navLinks.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=String(new Date().getFullYear());
const prefersReducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const revealTargets=document.querySelectorAll('.section-head,.about-copy,.fact,.project-card,.timeline-item,.skill-panel,.education-card,.courses,.learning-roadmap,.contact>div');
  revealTargets.forEach((element,index)=>{
    element.classList.add('scroll-reveal');
    element.style.setProperty('--reveal-delay',`${index%4*70}ms`);
  });
  document.body.classList.add('motion-ready');
  const revealObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  },{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  revealTargets.forEach(element=>revealObserver.observe(element));
}
if (window.matchMedia('(pointer: fine)').matches && !prefersReducedMotion) {
  const heroScene=document.querySelector('.hero-art');
  if (heroScene) {
    heroScene.addEventListener('pointermove',event=>{
      const bounds=heroScene.getBoundingClientRect();
      const x=(event.clientX-bounds.left)/bounds.width;
      const y=(event.clientY-bounds.top)/bounds.height;
      heroScene.style.setProperty('--scene-rotate-x',`${(0.5-y)*14}deg`);
      heroScene.style.setProperty('--scene-rotate-y',`${(x-0.5)*18}deg`);
    });
    heroScene.addEventListener('pointerleave',()=>{
      heroScene.style.removeProperty('--scene-rotate-x');
      heroScene.style.removeProperty('--scene-rotate-y');
    });
  }
  document.querySelectorAll('.project-card').forEach(card=>{
    card.addEventListener('pointermove',event=>{
      const bounds=card.getBoundingClientRect();
      const x=(event.clientX-bounds.left)/bounds.width;
      const y=(event.clientY-bounds.top)/bounds.height;
      card.style.setProperty('--tilt-x',`${(0.5-y)*14}deg`);
      card.style.setProperty('--tilt-y',`${(x-0.5)*16}deg`);
      card.style.setProperty('--pointer-x',`${x*100}%`);
      card.style.setProperty('--pointer-y',`${y*100}%`);
      card.classList.add('is-tilting');
    });
    card.addEventListener('pointerleave',()=>{
      card.classList.remove('is-tilting');
      card.style.removeProperty('--tilt-x');
      card.style.removeProperty('--tilt-y');
      card.style.removeProperty('--pointer-x');
      card.style.removeProperty('--pointer-y');
    });
  });
  document.querySelectorAll('.skill-panel,.fact,.education-card,.contact-card').forEach(card=>{
    card.addEventListener('pointermove',event=>{
      const bounds=card.getBoundingClientRect();
      const x=(event.clientX-bounds.left)/bounds.width;
      const y=(event.clientY-bounds.top)/bounds.height;
      card.style.setProperty('--tilt-x',`${(0.5-y)*10}deg`);
      card.style.setProperty('--tilt-y',`${(x-0.5)*12}deg`);
      card.style.setProperty('--pointer-x',`${x*100}%`);
      card.style.setProperty('--pointer-y',`${y*100}%`);
      card.classList.add('is-tilting');
    });
    card.addEventListener('pointerleave',()=>{
      card.classList.remove('is-tilting');
      card.style.removeProperty('--tilt-x');
      card.style.removeProperty('--tilt-y');
      card.style.removeProperty('--pointer-x');
      card.style.removeProperty('--pointer-y');
    });
  });
}
