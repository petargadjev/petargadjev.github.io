import { getPermalink, getBlogPermalink, getAsset } from './utils/permalinks';
import { profile } from './data/profile';

export const headerData = {
  links: [
    { text: 'Projects', href: getPermalink('/projects') },
    { text: 'Expertise', href: getPermalink('/expertise') },
    { text: 'Experience', href: getPermalink('/experience') },
    { text: 'Blog', href: getBlogPermalink() },
    {
      text: 'Beyond work',
      links: [
        { text: 'Photography', href: getPermalink('/photography') },
        { text: 'Music', href: getPermalink('/music') },
      ],
    },
  ],
  actions: [
    { text: 'Resume', href: profile.cv, target: '_blank', icon: 'tabler:download', variant: 'primary' as const },
  ],
};

export const footerData = {
  links: [
    {
      title: 'Work',
      links: [
        { text: 'Projects', href: getPermalink('/projects') },
        { text: 'Expertise', href: getPermalink('/expertise') },
        { text: 'Experience', href: getPermalink('/experience') },
        { text: 'Resume (PDF)', href: profile.cv },
      ],
    },
    {
      title: 'Writing',
      links: [
        { text: 'Blog', href: getBlogPermalink() },
        { text: 'RSS feed', href: getAsset('/rss.xml') },
      ],
    },
    {
      title: 'Beyond work',
      links: [
        { text: 'Photography', href: getPermalink('/photography') },
        { text: 'Music', href: getPermalink('/music') },
      ],
    },
    {
      title: 'Contact',
      links: [
        { text: 'Email', href: getPermalink('/#contact') },
        { text: 'LinkedIn', href: profile.linkedin },
        { text: 'GitHub', href: profile.github },
      ],
    },
  ],
  secondaryLinks: [],
  socialLinks: [
    { ariaLabel: 'LinkedIn', icon: 'tabler:brand-linkedin', href: profile.linkedin },
    { ariaLabel: 'GitHub', icon: 'tabler:brand-github', href: profile.github },
    { ariaLabel: 'Email', icon: 'tabler:mail', href: getPermalink('/#contact') },
    { ariaLabel: 'RSS', icon: 'tabler:rss', href: getAsset('/rss.xml') },
  ],
  footNote: `© ${new Date().getFullYear()} ${profile.name}. Photos, music and writing: all rights reserved. Built with <a class="underline hover:text-primary" href="https://github.com/arthelokyo/astrowind">AstroWind</a>`,
};
