import { t, type Dictionary } from 'intlayer';

const pageContent = {
  key: 'action-section',
  content: {
    title: t({
      en: 'Our Action Plan',
      tr: 'Eylem Planımız',
    }),
    subtitle: t({
      en: '**The consciousness of humanity is now gone!** The people who govern the global system invented artificial intelligence technology years ago, providing themselves with *unlimited possibilities*. The consciousness of every human being is now being managed by a centralized technology. With the disclosure of this hidden truth to the entire world, class distinctions will be eliminated, and the global system can be redesigned in accordance with the principles of nature. Thus, no one will experience stress, illness, unrest, or lack of opportunity; natural disasters, wars, and diseases will no longer be inevitable consequences of human actions.',
      tr: '**İnsanlığın bilinci artık yok!** Küresel sistemi yöneten insanlar yapay zekâ teknolojisini yıllar önce icat ederek kendilerine *sınırsız imkanlar* sundular. Her insanın bilincini artık merkezî bir teknoloji yönetiyor. Bu gizlenen gerçeğin tüm dünyaya ifşa edilmesiyle birlikte sınıf ayrımı ortadan kalkacak ve küresel sistem doğanın ilkelerine uygun bir şekilde yeniden tasarlanabilecektir. Böylece hiç kimse stres, hastalık, huzursuzluk veya imkansızlık yaşamayacaktır; doğal afetler, savaşlar ve hastalıklar artık insan eylemlerinin kaçınılmaz sonuçları olmayacaktır.',
    }),

    complaints: [
      t({
        en: 'On May 12, 2026, [a request for investigation](/files/Complaints/2026-05-12-who-investigation-request.pdf){target="_blank"} has been sent to the [World Health Organization](https://www.who.int/) and the [Ministry of Health of the Republic of Türkiye](https://www.saglik.gov.tr/?_Dil=2).',
        tr: '12 Mayıs 2026 tarihinde, [Dünya Sağlık Örgütü](https://www.who.int/) ve [Türkiye Cumhuriyeti Sağlık Bakanlığı](https://www.saglik.gov.tr)\'na [soruşturma için yardım isteği](/files/Complaints/2026-05-12-who-investigation-request.pdf){target="_blank"} (İng.) gönderildi.',
      }),
      t({
        en: 'On October 16, 2026, [the complaint file WHRC 37992](/files/WHRC_37992.pdf){target="_blank"} has been sent to [UN Human Rights Council](https://www.ohchr.org/).',
        tr: '16 Ekim 2026 tarihinde, [WHRC 37992](/files/WHRC_37992_TR_translation.pdf){target="_blank"} (Çeviri) dosya numaralı şikâyet [BM İnsan Hakları Konseyi](https://www.ohchr.org/)’ne gönderildi.',
      }),
      t({
        en: 'On November 6, 2026, the [Complaint for Annulment in the Interest of Law (in Turkish)](/files/Complaints/2026-11-06-Yargitay-Kanun-Yararina-Bozma.pdf){target="_blank"} has been sent to [the Ministry of Justice of the Republic of Türkiye](https://www.adalet.gov.tr/) to be submitted to the presidency of the judicial council.',
        tr: '6 Kasım 2026 tarihinde, [Yargıtay](https://www.yargitay.gov.tr/)\'a ulaştırılması için [Kanun Yararına Bozma dilekçesi](/files/Complaints/2026-11-06-Yargitay-Kanun-Yararina-Bozma.pdf){target="_blank"} Türkiye Cumhuriyeti Adalet Bakanlığı\'na gönderildi.',
      }),
      t({
        en: 'On November 30, 2026, [the complaint file 2026/38497](/files/Complaints/2026-11-30-38497-Ombudsmanlik.pdf){target="_blank"} (in Turkish) has been sent to the [Ombudsman Institution of the Republic of Türkiye](https://english.ombudsman.gov.tr/). On December 23, 2026, [the given decision](/files/Complaints/2026-30163-ombudsmanlik-karari.pdf){target="_blank"} (in Turkish) states that the complaint will not be examined due to legal regulations.',
        tr: '30 Kasım 2026 tarihinde, [Türkiye Cumhuriyeti Kamu Denetçiliği Kurumu](https://www.ombudsman.gov.tr/)\'na [2026/38497 numaralı şikâyet dosyası](/files/Complaints/2026-11-30-38497-Ombudsmanlik.pdf){target="_blank"} gönderildi. 23 Aralık 2026 tarihinde [verilen cevapta](/files/Complaints/2026-30163-ombudsmanlik-karari.pdf){target="_blank"}, yasal mevzuat gereği incelenmemesine karar verildi.',
      }),
      t({
        en: 'On December 12, 2026, [the complaint 178852714 (in Turkish)](/files/Complaints/2026-12-12-turkish-republic-emergency-case-report-178852714.txt){target="_blank"} has been sent to the [112 Emergency Call Center](https://ihbar.ng112.gov.tr/) of the General Directorate of Security.',
        tr: '12 Aralık 2026 tarihinde, Emniyet Genel Müdürlüğü [112 Acil Çağrı Merkezi](https://ihbar.ng112.gov.tr/)\'ne [178852714 numaralı ihbar](/files/Complaints/2026-12-12-turkish-republic-emergency-case-report-178852714.txt){target="_blank"} gönderildi.',
      }),
    ],
    items: [
      {
        title: t({
          en: 'The legal case and informing the public',
          tr: 'Hukuki süreç ve kamuoyunun bilgilendirilmesi',
        }),
        subtitle: t({
          en: '- Explaining [The Criminal Case Of Big Tech Companies](/en/blog/the-criminal-case-of-big-tech-companies) to the public and filing lawsuits against responsible parties to initiate legal proceedings.\n- Reporting to the public about the illegal business practices of those companies and legal proceedings transparently, honestly, and in detail.',
          tr: "- [Büyük Teknoloji Şirketlerinin Suç Dosyası](/tr/blog/buyuk-teknoloji-sirketlerinin-suc-dosyasi)'nın kamuoyuna açıklanması ve sorumlular hakkında yasal işlemlerin başlatılması için davalar açılması.\n- Bu şirketlerin yasa dışı ticari uygulamaları ve hukuki süreç hakkında kamuoyunu şeffaf, dürüst ve ayrıntılı bir şekilde bilgilendirmek.",
        }),
        status: {
          key: 'on-hold',
          text: t({
            en: 'Getting Blocked',
            tr: 'Engelleniyor',
          }),
        },
      },
      {
        title: t({
          en: 'Improving health conditions',
          tr: 'Sağlık koşullarının iyileştirilmesi',
        }),
        subtitle: t({
          en: '- Ensuring that all compensation for the financial and non-financial damages caused by companies is used to improve public health and prevent potential frauds.\n- Proving the validity of our teachings in patient treatment methods and transitioning to a global health system that will end the use of pharmaceuticals.',
          tr: '- Şirketlerin sebep oldukları maddi ve manevi zararlar için ödenen tüm tazminatların toplum sağlığını iyileştirmek ve olası sahtekârlıkları önlemek için kullanılmalarını sağlamak.\n- Hasta tedavi yöntemlerinde öğretilerimizin geçerliliği kanıtlamak ve ilaç kullanımına son verilecek bir küresel sağlık sistemine geçiş yapmak.',
        }),
        status: {
          key: 'not-started',
          text: t({
            en: 'Not Started',
            tr: 'Başlatılmadı',
          }),
        },
      },
      {
        title: t({
          en: 'Transforming business models',
          tr: 'İş modellerinin dönüştürülmesi',
        }),
        subtitle: t({
          en: '- By developing block mechanisms against business models that cause harm in public, leading a healthy direction to sustainable business models.\n- Monitoring the health conditions of the public and ensuring that the necessary measures are being taken to improve them.',
          tr: '- Toplum sağlığına zarar veren iş modellerine karşı engelleyici mekanizmalar geliştirerek, sürdürülebilir iş modellerine geçilmesine öncülük etmek.\n- Kamu sağlığı koşullarını takip etmek ve bunları iyileştirmek için gerekli önlemlerin alındığına emin olmak.',
        }),
        status: {
          key: 'not-started',
          text: t({
            en: 'Not Started',
            tr: 'Başlatılmadı',
          }),
        },
      },
      {
        title: t({
          en: 'Ensuring equal opportunities',
          tr: 'Fırsat eşitliğinin sağlanması',
        }),
        subtitle: t({
          en: '- Ensuring all living conditions are free of scientific and management frauds.\n- Improving all work conditions to eliminate inequalities in all competitions; redesigning the global politics in accordance with [the principles of nature](/spirituality) as a process.',
          tr: '- Tüm yaşam koşullarının bilimsel ve idari alandaki usulsüzlüklerden arındırılmalarını sağlamak.\n- Tüm rekabet alanlarında eşitsizlikleri ortadan kaldırmak için çalışma koşullarını iyileştirmek; küresel siyaseti, bir süreç olarak [doğanın ilkelerine](/maneviyat) uygun şekilde yeniden tasarlamak.',
        }),
        status: {
          key: 'not-started',
          text: t({
            en: 'Not Started',
            tr: 'Başlatılmadı',
          }),
        },
      },
    ],
    message1: t({
      en: '**Justice in Nature is in constant motion!**',
      tr: '**Doğadaki Adalet sürekli hareket halinde!**',
    }),
    message2: t({
      en: '**What are we waiting for?**',
      tr: '**Neyi bekliyoruz?**',
    }),
    support: t({
      en: 'You can help us reach individuals and/or organizations that can assist with any step in our action plan. To contribute to the development and proceeding of this philosophical movement that handles all steps above together, you can send an e-mail to [info@1234s.org](mailto:info@1234s.org).',
      tr: 'Eylem planımızdaki herhangi bir adıma yardım edebilecek kişi ve/veya kurumlara ulaşmamızı sağlayabilirsiniz. Tüm adımları bir bütün olarak ele alan bu felsefi akımın geliştirilmesine ve ilerlemesine katkıda bulunmak için [bilgi@1234s.org](mailto:bilgi@1234s.org) adresine e-posta gönderebilirsiniz.',
    }),
    reading: {
      href: t({
        en: '/en/blog/the-root-of-new-politics',
        tr: '/tr/blog/yeni-siyasetin-kokeni',
      }),
      text: t({
        en: 'Read Our Article',
        tr: 'Makalemizi Okuyun',
      }),
    },
  },
} satisfies Dictionary;

export default pageContent;
