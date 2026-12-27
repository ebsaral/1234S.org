import { t, type Dictionary } from 'intlayer';

const pageContent = {
  key: 'story-section',
  content: {
    title: t({
      en: 'Our Philosophy',
      tr: 'Felsefemiz',
    }),
    subtitle: t({
      en: 'We are a global organization that seeks universal solutions for the rights and freedoms of all living beings.',
      tr: 'Tüm canlıların yaşam hakları ve özgürlükleri için evrensel çözümler arayan küresel bir organizasyonuz.',
    }),
    description: t({
      en: 'We have seen that everything in nature is logical and can be explained through multidimensional cause-and-effect relationships. We have discovered the balance of Equality and Freedom within the wholeness of nature while many of our shared problems, such as chaos, stress, conflicts, wars, and diseases, still continue in different forms and at different times.\n\nWe have revealed the teachings of Logical Spirituality for the rights of all living beings. These universal explanations have not emerged merely as a thought exercise, but as the culmination of years of pain, tears, joy, loss, hope, and countless experiences.\n\nAny political belief, religion, or ideology that doesn\'t align with Equality and Freedom principles is definitely a marketing strategy and fraud of that era. Previous teachings that are widely accepted by people mostly focus on after life, and this issue has been blocking us from seeing how God exists in the realities of nature.\n\nIn the global system we all live in, all cultures actually share common reproofs. We envision that this open source system of thought is going to renew all beliefs, and it will be known simply as "Spirituality" at global scale when everyone understands [The God](){data-tooltip-id="tooltip" data-tooltip-content="Definitions pointing to the similar divine source: Yahweh, God, Allah, Brahman, Tao, Logos, Pangu, etc."}\'s logic in nature.',
      tr: 'Doğadaki her şeyin mantıklı olduğunu ve çok boyutlu sebep-sonuç ilişkileri ile açıklanabildiğini gördük. Kaos, stres, çatışmalar, savaşlar ve hastalıklar gibi birçok ortak sorunumuz hâlâ farklı biçimlerde ve farklı zamanlarda devam ederken, doğanın bütünlüğündeki Eşitlik ve Özgürlük dengesini keşfettik.\n\nTüm canlıların yaşam hakları için Mantıksal Maneviyat öğretilerini açığa çıkardık. Bu evrensel öğretiler öylesine bir düşünce egzersizi olarak değil, yıllarca yaşanan birçok acı, gözyaşı, sevinç, kayıp, umut ve deneyimlerin birleşimiyle ortaya çıktı.\n\nEşitlik ve Özgürlük ilkeleriyle uyumlu olmayan herhangi bir siyasi inanç, din veya ideoloji kesinlikle o dönemin bir pazarlama stratejisi ve sahtekârlığıdır. İnsanların yaygın olarak kabul ettikleri geçmişteki öğretilerin neredeyse tamamı ölümden sonrasına odaklanıyor, ve bu sorun Yaradan\'ın doğanın gerçeklerinde nasıl var olduğunu görmemizi engelliyordu.\n\nİçerisinde bulunduğumuz küresel sistemde, tüm kültürler aslında ortak sitem noktalarını paylaşıyor. Bu açık kaynak düşünce sisteminin tüm inançları yenileyeceğini ve [Tanrı](){data-tooltip-id="tooltip" data-tooltip-content="Benzer ilahi kaynağa işaret eden tanımlar: Yahweh, God, Allah, Brahman, Tao, Logos, Pangu vb."}\'nın doğadaki mantığını herkesin kavramasıyla birlikte küresel ölçekte yalnızca “Maneviyat” olarak adlandırılacağını öngörüyoruz.',
    }),
    explanation: t({
      en: 'Political system of thoughts are not developed according to the realities in nature: The truths of nature were distorted and altered through lies. Nature is still the same nature; the truths remain the same, and the lies are similar. The continued existence of realities such as illness, suffering, disasters, wars, and misfortune is the greatest proof that the truths of nature have been distorted. It means that somewhere, someone is still lying and committing acts of injustice.',
      tr: 'Politik düşünce sistemleri doğadaki gerçeklere uygun olarak gelişmedi: Yalanlarla doğadaki gerçekler çarpıtıldı ve değiştirildi. Doğa yine aynı doğa; gerçekler aynı, yalanlar benzer. Hâlâ hastalık, bela, felaket, savaş ve şanssızlık gibi gerçeklerin var olması doğadaki gerçeklerin çarpıtıldığının en büyük kanıtıdır. Birileri bir yerlerde yalan söylemeye ve haksızlık yapmaya devam ediyor demektir.',
    }),
    items: [
      {
        title: t({
          en: 'The God = The Realities of The Universe',
          tr: 'Tanrı = Evrendeki Gerçekler',
        }),
        description: t({
          en: '',
          tr: '',
        }),
      },
      {
        title: t({
          en: 'The Realities of Nature ≈ Scientific Truths',
          tr: 'Doğadaki Gerçekler ≈ Bilimsel Gerçekler',
        }),
        description: t({
          en: 'We feel The God in the realities of nature, which is a subset of the universe. The realities of nature are explained by scientific truths.',
          tr: "Evrenin bir alt kümesi olan doğanın gerçeklerinde Tanrı'yı hissederiz. Doğadaki gerçekler, bilimsel gerçekler ile açıklanır. ",
        }),
      },
      {
        title: t({
          en: 'The God ≈ Scientific Truths',
          tr: 'Tanrı ≈ Bilimsel Gerçekler',
        }),
        description: t({
          en: 'As we free ourselves from the frauds in scientific truths, we better understand The God.',
          tr: "Bilimsel gerçeklerdeki sahtekârlıklardan arındıkça, Tanrı'yı daha iyi anlarız.",
        }),
      },
    ],
    itemsNote: t({
      en: '= (equals) , ≈ (approximately equals)',
      tr: '= (eşittir) , ≈ (yaklaşık olarak eşittir)',
    }),
    theGod: t({
      en: 'The God is always here: The probability of being able to expose [The Criminal Case of Big Tech Companies](/en/blog/the-criminal-case-of-big-tech-companies) to the public was one in billions! When they invented machines to run the system for them, of course The Logic in Nature was going to be visible.',
      tr: "Tanrı her zaman burada: [Büyük Teknoloji Şirketlerinin Suç Dosyası](/tr/blog/buyuk-teknoloji-sirketlerinin-suc-dosyasi)'nı halka ifşa etme olasılığı milyarda birdi! Sistemlerini onlar için çalıştıracak makineleri icat ettiklerinde, tabii ki Doğadaki Mantık görünür olacaktı.",
    }),
    visit: t({
      en: 'Learn Logical Spirituality',
      tr: "Mantıksal Maneviyat'ı Öğrenin",
    }),
  },
} satisfies Dictionary;

export default pageContent;
