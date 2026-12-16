// Projetos exibidos na seção "Projetos".
// Título e descrição são traduzidos em src/i18n/translations.ts (projects.items),
// usando a mesma chave de cada projeto abaixo.
export const projects = {
  kolo: {
    repo: 'https://github.com/guilhermessalustiano/tcc-2',
    stack: ['React', 'Next.js', 'Prisma ORM', 'PostgreSQL', 'Docker'],
  },
  scace: {
    repo: 'https://github.com/guilhermessalustiano/scace',
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'Prisma ORM', 'MySQL', 'Docker'],
  },
  trocarquivo: {
    repo: 'https://github.com/guilhermessalustiano/trocarquivo',
    stack: ['Node.js', 'JavaScript', 'Nginx', 'Linux', 'systemd'],
  },
}

export type ProjectKey = keyof typeof projects
