import { getAllPosts } from '@/app/lib/posts';
import { Locales, type IntlayerConfig } from 'intlayer';
import { nextjsRewrite } from 'intlayer/routing';
import { availableLocales, defaultLocale } from './helpers';

type BlogPostRewrite = { en: string; tr: string };

const rewrites: { [key: string]: BlogPostRewrite } = {};

getAllPosts().forEach((post) => {
  const key = `/[locale]/blog/${post.metadata.slug}`;

  if (post.metadata.locale == Locales.ENGLISH) {
    if (key in rewrites) {
      rewrites[key][Locales.ENGLISH] = `/[locale]/blog/${post.metadata.name}`;
    } else {
      rewrites[key] = {
        [Locales.ENGLISH]: `/[locale]/blog/${post.metadata.name}`,
        [Locales.TURKISH]: ``,
      };
    }
  }

  if (post.metadata.locale == Locales.TURKISH) {
    if (key in rewrites) {
      rewrites[key][Locales.TURKISH] = `/[locale]/blog/${post.metadata.name}`;
    } else {
      rewrites[key] = {
        [Locales.TURKISH]: `/[locale]/blog/${post.metadata.name}`,
        [Locales.ENGLISH]: ``,
      };
    }
  }
});

export const blogPostRewrite = rewrites;

const config: IntlayerConfig = {
  internationalization: {
    locales: availableLocales,
    defaultLocale: defaultLocale,
  },
  content: {
    contentDir: ['contents'],
  },
  routing: {
    mode: 'prefix-all',
    rewrite: nextjsRewrite({
      '/[locale]/mission': {
        en: '/[locale]#mission',
        tr: '/[locale]#mission',
      },
      '/[locale]/misyon': {
        en: '/[locale]#mission',
        tr: '/[locale]#mission',
      },
      '/[locale]/team': {
        en: '/[locale]#team',
        tr: '/[locale]#team',
      },
      '/[locale]/ekip': {
        en: '/[locale]#team',
        tr: '/[locale]#team',
      },
      '/[locale]/philosophy': {
        en: '/[locale]/spirituality',
        tr: '/[locale]/maneviyat',
      },
      '/[locale]/file-explorer': {
        en: '/[locale]/file-explorer',
        tr: '/[locale]/dosya-gezgini',
      },
      ...blogPostRewrite,
      // Removed or renamed posts
      '/[locale]/blog/challenges-levels-rewards-and-punishments': {
        en: '/[locale]/blog/how-to-play-in-nature',
        tr: '/[locale]/blog/dogada-nasil-oynamaliyiz',
      },
      '/[locale]/blog/zorluklar-seviyeler-oduller-ve-cezalar': {
        en: '/[locale]/blog/how-to-play-in-nature',
        tr: '/[locale]/blog/dogada-nasil-oynamaliyiz',
      },
      '/[locale]/blog/the-scamming-case-of-big-tech-companies': {
        en: '/[locale]/blog/the-criminal-case-of-big-tech-companies',
        tr: '/[locale]/blog/buyuk-teknoloji-sirketlerinin-suc-dosyasi',
      },
      '/[locale]/blog/buyuk-teknoloji-sirketlerinin-dolandiricilik-vakasi': {
        en: '/[locale]/blog/the-criminal-case-of-big-tech-companies',
        tr: '/[locale]/blog/buyuk-teknoloji-sirketlerinin-suc-dosyasi',
      },
      '/[locale]/blog/the-rape-case-of-big-tech-companies': {
        en: '/[locale]/blog/the-criminal-case-of-big-tech-companies',
        tr: '/[locale]/blog/buyuk-teknoloji-sirketlerinin-suc-dosyasi',
      },
      '/[locale]/blog/buyuk-teknoloji-sirketlerinin-tecavuz-vakasi': {
        en: '/[locale]/blog/the-criminal-case-of-big-tech-companies',
        tr: '/[locale]/blog/buyuk-teknoloji-sirketlerinin-suc-dosyasi',
      },
      '/[locale]/blog/beggary': {
        en: '/[locale]/blog/modern-kingdoms',
        tr: '/[locale]/blog/cagimizin-kralliklari',
      },
      '/[locale]/blog/dilencilik': {
        en: '/[locale]/blog/modern-kingdoms',
        tr: '/[locale]/blog/cagimizin-kralliklari',
      },
      '/[locale]/blog/journey-of-luck': {
        en: '/[locale]/blog/how-to-play-in-nature',
        tr: '/[locale]/blog/dogada-nasil-oynamaliyiz',
      },
      '/[locale]/blog/sansin-yolculugu': {
        en: '/[locale]/blog/how-to-play-in-nature',
        tr: '/[locale]/blog/dogada-nasil-oynamaliyiz',
      },
    }),
  },
  log: {
    mode: 'verbose',
  },
  dictionary: {
    importMode: 'dynamic',
  },
};

export default config;
