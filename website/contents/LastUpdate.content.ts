import { insert, md, t, type Dictionary } from 'intlayer';

const pageContent = {
  key: 'last-update',
  content: {
    date: '2026-12-19',
    update: t({
      en: insert('Last content update: {{date}}'),
      tr: insert('Son içerik güncelleme: {{date}}'),
    }),
    reason: t({
      en: md('Update some answers in Frequently Asked Questions section.'),
      tr: md('Sıkça Sorulan Sorular bölümündeki bazı cevaplar güncellendi.'),
    }),
  },
} satisfies Dictionary;

export default pageContent;
