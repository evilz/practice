import { getPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Practice',
      href: getPermalink('/practice'),
    },
    {
      text: 'Sources',
      href: 'https://github.com/evilz/practice/tree/main/practice',
    },
    {
      text: 'GitHub',
      href: 'https://github.com/evilz/practice',
    },
  ],
  actions: [{ text: 'Browse Practice', href: getPermalink('/practice') }],
};

export const footerData = {
  links: [
    {
      title: 'Catalog',
      links: [
        { text: 'All Practice', href: getPermalink('/practice') },
        { text: 'Source tree', href: 'https://github.com/evilz/practice/tree/main/practice' },
      ],
    },
    {
      title: 'Repository',
      links: [
        { text: 'Practice folders', href: 'https://github.com/evilz/practice/tree/main/practice' },
        { text: 'GitHub repository', href: 'https://github.com/evilz/practice' },
      ],
    },
  ],
  secondaryLinks: [],
  socialLinks: [{ ariaLabel: 'Github', icon: 'tabler:brand-github', href: 'https://github.com/evilz/practice' }],
  footNote: `
    Consolidated by <a class="text-blue-600 underline dark:text-muted" href="https://github.com/evilz">evilz</a>.
  `,
};
