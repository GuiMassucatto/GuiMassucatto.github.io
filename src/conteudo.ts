export const perfil = {
  nome: 'Guilherme Stafocher Massucatto',
  titulo: 'Desenvolvedor Full Stack',
  cidade: 'Limeira - SP',
  resumo:
    'Estudante de Análise e Desenvolvimento de Sistemas na UNICAMP e desenvolvedor full stack. Já desenvolvi aplicações web, APIs REST e soluções com integração de IA, utilizando tecnologias como JavaScript, Python, Node.js e SQL. Busco oportunidades de estágio em Desenvolvimento de Software.',
  descricaoSite: 'Portfólio de Guilherme Stafocher Massucatto, desenvolvedor full stack. Projetos, experiência e contato.',
};

export const links = {
  email: 'guimassucatto2@email.com',
  linkedin: 'https://www.linkedin.com/in/guilherme-stafocher-massucatto-10ab16376',
  github: 'https://github.com/GuiMassucatto',
  instagram: 'https://www.instagram.com/guimassucatto_07/',
  curriculo: '/images/perfil/Currículo 2026.2 - Guilherme Stafocher Massucatto.pdf',
  lattes: 'http://lattes.cnpq.br/1319725160789191',
};

export type Projeto = {
  nome: string;
  tag: string; 
  tipos: string[];
  stats: Record<string, number>; 
  texto: string;
  habilidade?: string; 
  status: 'capturado' | 'visto'; 
  link: string;
  codigo?: string;
  icone?: string; 
  imagem?: string; 
};

export const destaque = {
  tag: 'Institucional · Sistema de Gestão',
  selo: 'Publicado',
  nome: 'Sistema de agendamento de laboratórios',
  texto: 'Aplicação web desenvolvida para uma instituição de ensino, substituindo o processo manual de agendamento de laboratórios por um sistema digital centralizado. A solução organiza a disponibilidade e as reservas, reduzindo o tempo de agendamento de aproximadamente 1min30s para 20–25 segundos.',
  parte: [
    'Back-end: desenvolvimento de API REST utilizando Node.js e Express para gerenciar os agendamentos.',
    'Banco de dados: modelagem e integração com MySQL utilizando Prisma ORM.',
    'Automação: digitalização do processo de reservas, centralizando informações e simplificando o gerenciamento dos laboratórios.',
  ],
  stack: [
    'Node.js',
    'Express',
    'APIs REST',
    'Prisma ORM',
    'MySQL',
  ],
  aviso: 'Projeto institucional desenvolvido para uma instituição de ensino. Código-fonte e informações internas não são públicos.',
};

export const projetos: Projeto[] = [
  {
    nome: 'SynapLearn',
    tag: 'TCC · Educação & Tecnologia',
    tipos: ['Full Stack', 'IA'],
    stats: { Front: 85, Back: 85, Banco: 80, Deploy: 75 },
    texto: 'Uma plataforma de estudos que combina gamificação e inteligência artificial para transformar a organização acadêmica em uma experiência mais interativa. Conta com gerenciamento de tempo, relatórios de desempenho, conquistas e chatbot inteligente para tirar dúvidas.',
    status: 'capturado',
    link: 'https://synaplearn.vercel.app/',
    codigo: 'https://github.com/GuilhermeCanina/TCC-Senai2025',
    habilidade: 'Sinapse Digital: Conecta tecnologias para potencializar o aprendizado.',
    icone: '/images/projetos/icone-synaplearn.jpeg',
    imagem: '/images/projetos/synaplearn.gif',
  },
  {
    nome: 'DirWatch',
    tag: 'Pessoal · Linux & Automação',
    tipos: ['Automação', 'Shell Script'],
    stats: { Front: 10, Back: 75, Banco: 15, Deploy: 45 },
    texto: 'Um sistema de monitoramento contínuo de diretórios desenvolvido em Bash, capaz de detectar criações, modificações e remoções de arquivos. Conta com geração automática de logs, alertas coloridos, contagem de eventos, encerramento seguro por sinais e testes automatizados.',
    status: 'capturado',
    link: 'https://github.com/user-attachments/assets/f766a660-14b2-4a1a-bde5-8904a1f47aba',
    codigo: 'https://github.com/GuiMassucatto/dirwatch',
    habilidade: 'Sentinela de Diretórios: Monitora alterações em tempo real para manter a integridade dos arquivos.',
    icone: '/images/projetos/icone-dirwatch.png',
    imagem: '/images/projetos/dirwatch.gif',
  },
];

export const experiencias = [
  {
    data: 'Fev. 2025 – Dez. 2025',
    cargo: 'Jovem Aprendiz em Desenvolvimento de Sistemas',
    onde: 'FILO S/A',
    itens: ['Participação no programa de Jovem Aprendiz em Desenvolvimento de Sistemas, conciliado à formação técnica em Desenvolvimento de Sistemas pelo SENAI.', 'Formação técnica com foco em programação, banco de dados, desenvolvimento de aplicações e integração de sistemas.', 'Desenvolvimento de projetos e atividades práticas durante a formação, aplicando conceitos de lógica de programação e desenvolvimento de software.'],
  },
  {
    data: 'Ago. 2026 – Atual',
    cargo: 'Professor de Programação',
    onde: 'Semeia Code',
    itens: ['Atuação como professor no projeto de extensão Semeia Code, ministrando aulas de Programação Python para estudantes do Ensino Médio da rede pública.', 'Responsável por apresentar conceitos de lógica de programação e fundamentos da computação, além de introduzir conteúdos da linguagem Python, como variáveis, operadores, estruturas condicionais e de repetição, listas, funções e dicionários.'],
  },
];

export const cursos = [
  {
    emissor: 'BluePex · Curso',
    nome: 'Cybersecurity Framework',
    data: 'Concluído em 2026',
    imagem: '/images/cursos/curso-bluepex.png',
    link: '/images/cursos/Certificado Cibersegurança (BluePex Academy).pdf',
  },
  {
    emissor: 'IBM SkillsBuild · Curso',
    nome: 'IA generativa para desenvolvimento de software',
    data: 'Concluído em 2026',
    imagem: '/images/cursos/curso-ia.webp',
    link: '/images/cursos/Curso IA - IBM Skills.pdf',
  },
  {
    emissor: 'Extecamp · Curso',
    nome: 'Introdução ao GNU/Linux',
    data: 'Concluído em 2026',
    imagem: '/images/cursos/curso-linux.png',
    link: '/images/cursos/Certificado Introdução ao GNU_Linux - Extecamp.pdf',
  },
];

export type Premio = {
  tipo: 'Ouro' | 'Bronze' | 'SENAI';
  ano: string;
  nome: string;
  desc: string;
  certificado?: string;
};

export const premios: Premio[] = [
  { tipo: 'Ouro', ano: '2025', nome: 'Medalha de Ouro', desc: 'OBA · Olimpíada Brasileira de Astronomia e Astronáutica', certificado: '/images/premios/Certificado - OBA.pdf' },
  { tipo: 'Bronze', ano: '2025', nome: 'Medalha de Bronze', desc: 'ONC · Olimpíada Nacional de Ciências, Matemática e Física', certificado: '/images/premios/Certificado - ONC.pdf' },
  { tipo: 'SENAI', ano: '2025', nome: 'Aluno Destaque - Bronze', desc: 'SENAI · Técnico em Desenvolvimento de Sistemas', certificado: '/images/premios/Aluno Destaque - SENAI.pdf' },
];

export const sobre = {
  texto:
    'Sou estudante de Análise e Desenvolvimento de Sistemas na UNICAMP e desenvolvedor de software em constante evolução. Encaro cada projeto como uma oportunidade de transformar ideias em soluções reais, aprofundar meus conhecimentos e explorar novas tecnologias. Tenho interesse especial pelo desenvolvimento Back-end, construção de APIs e integração de sistemas, mas gosto de compreender o desenvolvimento como um todo. Acredito que evoluir na tecnologia vai além de aprender novas ferramentas: envolve investigar problemas, experimentar possibilidades e buscar soluções eficientes. Estou sempre em busca de novos desafios que me permitam aprender na prática, colaborar com outras pessoas e construir experiências que gerem impacto.',
  formacao: [
    { curso: 'Tecnologia em Análise e Desenvolvimento de Sistemas', onde: 'UNICAMP · Fev. 2026 – atual' },
    { curso: 'Curso Técnico em Desenvolvimento de Sistemas', onde: 'SENAI · Jan. 2024 – Dez. 2025' },
  ],
  stack: {
    linguagens: ['JavaScript', 'TypeScript', 'Python', 'C'],
    'front-end': ['React', 'HTML', 'CSS'],
    'back-end': ['Node.js', 'Express', 'APIs REST', 'Prisma'],
    bancos: ['PostgreSQL', 'MySQL', 'SQLite'],
    ferramentas: ['Git', 'GitHub', 'Docker', 'Insomnia', 'Swagger'],
  } as Record<string, string[]>,
};

export const cartao = {
  id: '23022026',
  experiencia: '3 anos de estrada',
  totalInsignias: 8,
  foto: '/images/perfil/Foto de Rosto - Guilherme Stafocher Massucatto.jpeg',
};

export const contato = {
  texto: 'Estou aberto a novas oportunidades. O jeito mais rápido de falar comigo é por e-mail ou LinkedIn.',
};