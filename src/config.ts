import type { Site, Ui, Features } from './types'

export const SITE: Site = {
  website: 'https://jiahechen2002.github.io/',
  base: '/',
  title: 'Jiahe Chen',
  description:
    'Trustworthy ML, multimodal intelligence, and agent systems — Ph.D. student at Zhejiang University',
  author: 'Jiahe Chen',
  lang: 'en',
  ogLocale: 'en_US',
  imageDomains: ['cdn.bsky.app', 'images.unsplash.com'],
}

export const UI: Ui = {
  internalNavs: [
    {
      path: '/blog',
      title: 'Blog',
      displayMode: 'alwaysText',
      text: 'Blog',
    },
    {
      path: '/publications',
      title: 'Publications',
      displayMode: 'alwaysText',
      text: 'Publications',
    },
    {
      path: '/projects',
      title: 'Projects',
      displayMode: 'alwaysText',
      text: 'Projects',
    },
  ],
  socialLinks: [
    {
      link: 'https://github.com/JiaheChen2002',
      title: 'Jiahe Chen on GitHub',
      displayMode: 'alwaysIcon',
      icon: 'i-uil-github-alt',
    },
    {
      link: 'https://scholar.google.com/citations?user=5cw7ZksAAAAJ&hl=en',
      title: 'Jiahe Chen on Google Scholar',
      displayMode: 'alwaysIcon',
      icon: 'i-simple-icons-googlescholar',
    },
  ],
  navBarLayout: {
    left: [],
    right: ['internalNavs', 'hr', 'socialLinks', 'hr', 'themeButton'],
    mergeOnMobile: true,
  },
  tabbedLayoutTabs: false,
  postView: {
    postMetaStyle: 'minimal',
    useCoverAltAsCaption: true,
  },
  groupView: {
    maxGroupColumns: 3,
    showGroupItemColorOnHover: true,
  },
  githubView: {
    monorepos: [],
    mainLogoOverrides: [],
    subLogoMatches: [],
  },
  externalLink: {
    newTab: true,
    cursorType: '',
    showNewTabIcon: true,
  },
}

/**
 * Globally controls whether to enable special features:
 *  - Set to `false` or `[false, {...}]` to disable the feature.
 *  - Set to `[true, {...}]` to enable and configure the feature.
 */
export const FEATURES: Features = {
  slideEnterAnim: [true, { enterStep: 80 }],
  ogImage: [
    true,
    {
      authorOrBrand: `${SITE.title}`,
      fallbackTitle: `${SITE.description}`,
      fallbackBgType: 'plum',
      collections: [{ collection: 'blog', pathnamePrefix: '/blog' }],
    },
  ],
  toc: [
    true,
    {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
      displayPosition: 'right',
      displayMode: 'content',
    },
  ],
  share: false,
  giscus: false,
  search: false,
  tag: false,
}
