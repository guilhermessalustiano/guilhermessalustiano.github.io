export const languages = ['pt', 'en'] as const
export type Language = (typeof languages)[number]

export const htmlLang: Record<Language, string> = {
  pt: 'pt-BR',
  en: 'en',
}

export const translations = {
  pt: {
    nav: {
      label: 'Navegação principal',
      about: 'Sobre',
      projects: 'Projetos',
      contact: 'Contato',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
    },
    theme: {
      toLight: 'Ativar modo claro',
      toDark: 'Ativar modo escuro',
    },
    language: {
      label: 'Idioma',
    },
    hero: {
      name: 'Guilherme Salustiano',
      role: 'full-stack · linux · self-hosting',
      description:
        'Desenvolvo aplicações Full-stack com foco no ambiente web, de modo a resolver problemas ou digitalizar processos. Também trabalho com ambientes Linux, onde desenvolvo e hospedo minhas soluções.',
      projects: 'Ver projetos',
      contact: 'Entrar em contato',
      photoAlt: 'Foto de Guilherme',
    },
    about: {
      kicker: 'sobre',
      title: 'Sobre mim',
      paragraphs: [
        'Sou desenvolvedor Full-stack e administrador de servidores e ambientes Linux, formado em Ciência da Computação pela UNIP Campinas e Técnico em Desenvolvimento de Sistemas integrado ao Ensino Médio pela ETEC Bento Quirino.',
        'Trabalho no desenvolvimento e na manutenção de sistemas de ponta a ponta: do front-end, passando pela construção do back-end e pela modelagem do banco de dados, até a hospedagem e a disponibilidade da aplicação.',
        'Estou sempre estudando novas tecnologias e aprimorando métodos já utilizados, com o objetivo de entregar sistemas com código legível e fácil de manter.',
      ],
      skillsTitle: 'Stacks e habilidades',
      groups: {
        languages: 'Linguagens',
        frontend: 'Front-end',
        backend: 'Back-end',
        databases: 'Bancos de dados',
        infra: 'Infraestrutura e servidores',
        tools: 'Ferramentas e outros',
      },
      faqTitle: 'Perguntas frequentes',
      faq: [
        {
          question: 'Você está buscando novas oportunidades?',
          answer:
            'Sim, com disponibilidade para início imediato. Prefiro vagas híbridas ou presenciais em Campinas e região, com vínculo CLT, mas também estou aberto a oportunidades remotas e PJ. Propostas para São Paulo podem ser avaliadas conforme as condições oferecidas, e também aceito projetos freelance pontuais.',
        },
        {
          question: 'Por que você escolheu desenvolvimento e infraestrutura?',
          answer:
            'Tudo começou na ETEC, onde fiz o técnico em Desenvolvimento de Sistemas para iniciar minha formação profissional antes da graduação. Escolhi Ciência da Computação para aprofundar a base teórica e entender os métodos e processos envolvidos na construção de sistemas, muitos deles além das linhas de código. A infraestrutura veio no estágio, onde meu supervisor me apresentou a esse mundo e descobri que gosto de gerenciar processos e garantir que serviços e sistemas fiquem no ar.',
        },
        {
          question: 'Qual é a sua stack principal hoje?',
          answer:
            'No front-end, trabalho com TypeScript, React, Next.js e Tailwind CSS; no back-end, com Node.js, Prisma ORM e PostgreSQL. Durante o estágio, também trabalhei bastante com PHP e WordPress.',
        },
        {
          question: 'Você tem experiência profissional na área?',
          answer:
            'Sim. Fiz estágio de TI na Unicamp por 2 anos, atuando em várias frentes: redes e servidores, desenvolvimento e manutenção de sites WordPress e suporte aos usuários. O principal projeto desse período foi a intranet, que desenvolvi. Fora do estágio, desenvolvi o SCACE e o Kolô, meu TCC, ambos voltados a resolver problemas reais.',
        },
        {
          question: 'Por que você hospeda as próprias aplicações e como é a sua infraestrutura?',
          answer:
            'Hospedar minhas aplicações me ajuda a entender o que é preciso para mantê-las no ar, além de dar mais controle e privacidade sobre os dados. No estágio, mantinha os serviços em VMs em servidores Linux locais, com Nginx, backups automatizados via shell script e SSH e monitoramento com Zabbix. O Docker e o Caddy entraram no Kolô, e hoje estou migrando projetos que rodam em VMs locais, como o SCACE, para uma VPS na Oracle Cloud com Caddy. Este portfólio fica no GitHub Pages.',
        },
        {
          question: 'O que você busca para o seu futuro profissional?',
          answer:
            'Meu foco principal é seguir evoluindo no desenvolvimento Full-stack, de preferência em um ambiente com processos maduros e próximo da infraestrutura. Também tenho interesse em DevOps e, dependendo da vaga, na área de dados, que estudei em um curso de Python da Data Science Academy. Hoje coloco isso em prática no SCACE, que segue recebendo novas funcionalidades, incluindo análise de dados, e será publicado na minha VPS.',
        },
      ],
    },
    projects: {
      kicker: 'projetos',
      title: 'Projetos',
      subtitle: 'Alguns dos projetos que desenvolvi. O código de todos está disponível no GitHub.',
      path: '~/projetos/',
      stackLabel: 'Tecnologias utilizadas',
      repo: 'repositório',
      viewAll: 'Ver todos os projetos no GitHub',
      items: {
        kolo: {
          title: 'Kolô',
          description:
            'Projeto de TCC da graduação em Ciência da Computação. Um sistema web desenvolvido para um ateliê e estúdio de tatuagem. Possui funcionalidades relacionadas a catálogo de obras, agendamento de tatuagem, checkout, carrinho, painel administrativo, cadastro de tipos visitante, cliente, artista e administrador.',
        },
        scace: {
          title: 'SCACE',
          description:
            'Sistema de cálculo de custo de entrega para entregadores de plataformas como Mercado Livre, Shopee e iFood. Gerencia usuários, veículos, agências e rotas, calculando o gasto de combustível de cada rota.',
        },
        trocarquivo: {
          title: 'Trocarquivo',
          description:
            'Envio, listagem, download, renomeação e exclusão de arquivos com API Node.js sem dependências externas, servida pelo Nginx e rodando como serviço no Linux (systemd) e no Windows.',
        },
      },
    },
    footer: {
      kicker: 'contato',
      name: 'Guilherme Salustiano',
      role: 'Desenvolvedor Full-stack | Administrador de Sistemas e Ambientes Linux',
      cta: 'Vamos conversar?',
      ctaText: 'Tem um projeto, uma vaga ou uma ideia? Me mande um e-mail ou me chame nas redes.',
      copyEmail: 'Copiar e-mail',
      copied: 'copiado ✓',
      rights: 'Todos os direitos reservados.',
      social: 'Redes sociais',
      email: 'Enviar e-mail',
    },
  },
  en: {
    nav: {
      label: 'Main navigation',
      about: 'About',
      projects: 'Projects',
      contact: 'Contact',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    theme: {
      toLight: 'Switch to light mode',
      toDark: 'Switch to dark mode',
    },
    language: {
      label: 'Language',
    },
    hero: {
      name: 'Guilherme Salustiano',
      role: 'full-stack · linux · self-hosting',
      description:
        'I develop Full-stack applications focused on the web environment, with the goal of solving problems or digitizing processes. I also work with Linux environments, where I develop and host my solutions.',
      projects: 'View projects',
      contact: 'Get in touch',
      photoAlt: 'Photo of Guilherme',
    },
    about: {
      kicker: 'about',
      title: 'About me',
      paragraphs: [
        "I'm a Full-stack developer and Linux server and environment administrator. I hold a bachelor's degree in Computer Science from UNIP Campinas and a technical diploma in Systems Development, earned alongside high school, from ETEC Bento Quirino.",
        'I develop and maintain systems end to end: from the front-end, through building the back-end and modeling the database, all the way to hosting the application and keeping it available.',
        "I'm always learning new technologies and refining the methods I already use, so I can deliver systems with readable, maintainable code.",
      ],
      skillsTitle: 'Stacks and skills',
      groups: {
        languages: 'Languages',
        frontend: 'Front-end',
        backend: 'Back-end',
        databases: 'Databases',
        infra: 'Infrastructure & servers',
        tools: 'Tools & more',
      },
      faqTitle: 'Frequently asked questions',
      faq: [
        {
          question: 'Are you looking for new opportunities?',
          answer:
            "Yes, and I'm available to start immediately. I prefer hybrid or on-site positions in the Campinas area under a CLT (full-time employment) contract, but I'm also open to remote and contractor (PJ) opportunities. Offers in São Paulo can be considered depending on the conditions, and I also take on occasional freelance projects.",
        },
        {
          question: 'Why did you choose development and infrastructure?',
          answer:
            'It all started at ETEC, where I took the technical course in Systems Development to begin my professional training before college. I chose Computer Science to deepen the theoretical foundation and understand the methods and processes behind building systems, many of which go beyond the code itself. Infrastructure came during my internship, when my supervisor introduced me to that world and I found that I enjoy managing processes and keeping services and systems up and running.',
        },
        {
          question: 'What is your main stack today?',
          answer:
            'On the front-end, I work with TypeScript, React, Next.js and Tailwind CSS; on the back-end, with Node.js, Prisma ORM and PostgreSQL. During my internship, I also worked extensively with PHP and WordPress.',
        },
        {
          question: 'Do you have professional experience?',
          answer:
            'Yes. I spent 2 years as an IT intern at Unicamp, working on many fronts: networks and servers, building and maintaining WordPress sites, and user support. The main project of that period was the intranet, which I developed. Outside the internship, I built SCACE and Kolô, my capstone project, both aimed at solving real-world problems.',
        },
        {
          question: 'Why do you host your own applications, and what does your infrastructure look like?',
          answer:
            "Hosting my own applications helps me understand what it takes to keep them running, and it gives me more control and privacy over the data. During my internship, I ran services on VMs on local Linux servers, with Nginx, automated backups via shell scripts and SSH, and monitoring with Zabbix. Docker and Caddy came in with Kolô, and I'm currently migrating projects that run on local VMs, such as SCACE, to an Oracle Cloud VPS with Caddy. This portfolio is hosted on GitHub Pages.",
        },
        {
          question: 'What are you looking for in your professional future?',
          answer:
            "My main focus is to keep growing as a Full-stack developer, ideally in an environment with mature processes and close to infrastructure. I'm also interested in DevOps and, depending on the role, in data, which I studied in a Python course from Data Science Academy. I'm putting this into practice in SCACE, which keeps getting new features, including data analysis, and will be deployed to my VPS.",
        },
      ],
    },
    projects: {
      kicker: 'projects',
      title: 'Projects',
      subtitle: "Some of the projects I've built. All of the source code is available on GitHub.",
      path: '~/projects/',
      stackLabel: 'Technologies used',
      repo: 'repository',
      viewAll: 'View all projects on GitHub',
      items: {
        kolo: {
          title: 'Kolô',
          description:
            'Undergraduate thesis project (Computer Science). A web system built for a tattoo studio and art atelier, with an artwork catalog, tattoo booking, cart and checkout, an admin dashboard and visitor, client, artist and admin accounts.',
        },
        scace: {
          title: 'SCACE',
          description:
            'Delivery cost calculator for couriers working on platforms like Mercado Livre, Shopee and iFood. Manages users, vehicles, pickup agencies and routes, calculating the fuel cost of each route.',
        },
        trocarquivo: {
          title: 'Trocarquivo',
          description:
            'File upload, listing, download, renaming and deletion with a dependency-free Node.js API, served through Nginx and running as a service on Linux (systemd) and Windows.',
        },
      },
    },
    footer: {
      kicker: 'contact',
      name: 'Guilherme Salustiano',
      role: 'Full-stack Developer | Linux Systems & Environments Administrator',
      cta: "Let's talk?",
      ctaText: 'Got a project, a job opening or an idea? Send me an email or reach me on social media.',
      copyEmail: 'Copy email',
      copied: 'copied ✓',
      rights: 'All rights reserved.',
      social: 'Social links',
      email: 'Send an email',
    },
  },
} satisfies Record<Language, unknown>

export type Translation = (typeof translations)['pt']
