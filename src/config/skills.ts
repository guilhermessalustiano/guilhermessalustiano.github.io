// TODO: ajuste as stacks e habilidades conforme a sua experiência real.
// Os nomes dos grupos são traduzidos em src/i18n/translations.ts (about.groups).
export const skills = {
  languages: ['JavaScript', 'TypeScript', 'Python', 'PHP'],
  frontend: ['HTML', 'CSS', 'Bootstrap', 'jQuery', 'React', 'Tailwind CSS', 'Next.js'],
  backend: ['Node.js', 'Prisma ORM'],
  databases: ['MySQL', 'MariaDB', 'PostgreSQL'],
  infra: ['Linux', 'Nginx', 'KVM (virtualization)'],
  tools: ['Git', 'GitHub', 'WordPress'],
}

export type SkillGroup = keyof typeof skills
