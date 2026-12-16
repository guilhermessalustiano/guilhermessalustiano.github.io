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
        'Sou desenvolvedor Full-stack e gosto de transformar problemas reais em aplicações web simples de usar. Trabalho do front-end ao back-end, cuidando da interface, das regras de negócio e do banco de dados.',
        'Também tenho afinidade com ambientes Linux: configuro servidores, automatizo tarefas e hospedo minhas próprias soluções, o que me dá uma visão completa do ciclo de vida de uma aplicação.',
        'Estou sempre estudando novas tecnologias e boas práticas para entregar código limpo, acessível e fácil de manter.',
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
          question: 'Você está disponível para novos projetos?',
          answer:
            'Sim! Estou aberto a projetos freelance, parcerias e oportunidades de trabalho. Entre em contato contando um pouco sobre a sua ideia.',
        },
        {
          question: 'Quais tipos de projeto você desenvolve?',
          answer:
            'Principalmente aplicações web Full-stack: sistemas internos, painéis administrativos, sites institucionais e ferramentas que digitalizam processos.',
        },
        {
          question: 'Você também cuida da hospedagem e do deploy?',
          answer:
            'Sim. Configuro servidores Linux, faço o deploy da aplicação e deixo tudo pronto para rodar em produção, incluindo domínio e certificado HTTPS.',
        },
        {
          question: 'Como posso entrar em contato?',
          answer:
            'Você pode me enviar um e-mail ou falar comigo pelas redes sociais listadas na seção de contato, no fim da página.',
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
        "I develop Full-stack applications focused on the web environment, with the goal of solving problems or digitizing processes. I also work with Linux environments, where I develop and host my solutions.",
      projects: 'View projects',
      contact: 'Get in touch',
      photoAlt: 'Photo of Guilherme',
    },
    about: {
      kicker: 'about',
      title: 'About me',
      paragraphs: [
        "I'm a Full-stack developer who enjoys turning real-world problems into easy-to-use web applications. I work from front-end to back-end, taking care of the interface, the business rules and the database.",
        'I also have a strong affinity for Linux environments: I set up servers, automate tasks and host my own solutions, which gives me a complete view of an application\'s lifecycle.',
        "I'm always learning new technologies and best practices to deliver clean, accessible and maintainable code.",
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
          question: 'Are you available for new projects?',
          answer:
            "Yes! I'm open to freelance projects, partnerships and job opportunities. Get in touch and tell me a bit about your idea.",
        },
        {
          question: 'What kind of projects do you build?',
          answer:
            'Mainly Full-stack web applications: internal systems, admin dashboards, institutional websites and tools that digitize processes.',
        },
        {
          question: 'Do you also handle hosting and deployment?',
          answer:
            'Yes. I set up Linux servers, deploy the application and get everything ready for production, including domain and HTTPS certificate.',
        },
        {
          question: 'How can I get in touch?',
          answer:
            'You can send me an email or reach me through the social links in the contact section at the bottom of the page.',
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
