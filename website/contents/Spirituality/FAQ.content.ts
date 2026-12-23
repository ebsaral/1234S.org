import { t, type Dictionary } from 'intlayer';

interface FAQContent {
  title: Record<string, string>;
  description: Record<string, string>;
  items: {
    title: Record<string, string>;
    subtitle: Record<string, string>;
  }[];
  contact: Record<string, string>;
}

const pageContent = {
  key: 'faq-section',
  content: {
    title: t({
      en: 'Frequently Asked Questions',
      tr: 'Sıkça Sorulan Sorular',
    }),
    description: t({
      en: 'You can find our summarized answers to the common questions have appeared in the mind throughout some civilizations. For detailed explanations, you can read the articles in [Our Story](/en/blog) page.',
      tr: 'Bazı kültürlerin zihinlerde oluşturduğu genel sorulara verdiğimiz özet cevapları burada bulabilirsiniz. Detaylı açıklamalar için [Hikâyemiz](/tr/blog) sayfasındaki içerikleri okuyabilirsiniz.',
    }),
    items: [
      {
        title: t({
          en: 'Why did we come to the world?',
          tr: 'Dünyaya neden geldik?',
        }),
        subtitle: t({
          en: 'No living being has ever learned the answer to this question. We continue to wonder how we came to be. Because we can understand how The God manifests itself in nature through the teachings of Logical Spirituality, according to the most current information we have, we came to this world to live. By placing life at the center, we continue to gain meaning at the points where our own (self/soul) journeys intersect. What happens after death is not a question we can answer, because we experience rewards and punishments within the framework of natural justice. Within the universe, which transforms independently of space and time, the reality of death appears to be only a definition within our personal perspectives.',
          tr: 'Bu sorunun cevabını hiçbir canlı şimdiye kadar öğrenemedi. Nasıl geldiğimizi düşünmeye devam ediyoruz. Mantıksal Maneviyat öğretileriyle Tanrı’nın doğada nasıl varlık gösterdiğini anlayabildiğimiz için, elimizdeki en güncel bilgiye göre dünyaya yaşamak için geldik. Yaşamı merkezimize alarak kendi (kişisel/ruhsal) serüvenlerimizin kesiştiği noktalarda anlamlar kazanmaya devam ediyoruz. Öldükten sonra ne olacağı bizim cevap bulabileceğimiz bir soru değil, çünkü doğadaki adalet çerçevesinde ödülleri ve cezaları hissettiğimiz gerçekte deneyimliyoruz. Mekandan ve zamandan bağımsız dönüşüm gösteren evrenin içinde ölüm gerçeği, yalnızca kişisel bakış açımızdaki bir olgu olarak gözüküyor.',
        }),
      },
      {
        title: t({
          en: 'Is life nothing more than a test?',
          tr: 'Yaşam bir sınavdan ibaret mi?',
        }),
        subtitle: t({
          en: 'Since we ourselves create the general stresses and troubles in life, we can again find the answer within ourselves. Every negative thought and form of behavior directed against the sanctity of life is doomed to disappear in the justice of nature. Around this fundamental truth, it can be seen that no negatively (harmfully) perceived trial in our lives carries any lasting meaning. When we review and restructure the responsibilities we undertake in harmony with nature, we stop seeing life as a test. We simply live to fulfill our basic responsibilities and strive to preserve the sanctity of life.',
          tr: 'Yaşamdaki genel stresleri ve sıkıntıları bizler yarattığımız için cevabını yine kendimizde bulabiliriz. Yaşamın kutsallığı üzerine getirilen her olumsuz düşünce ve davranış biçimi doğanın adaletinde yok olmaya mahkumdur. Bu temel gerçek etrafında, hayatımızdaki olumsuz (zararlı) anlamdaki hiçbir sınavın kalıcı bir mana taşımadığı görülebilir. Üstlendiğimiz sorumlulukları doğayla uyum içerisinde gözden geçirip yeniden yapılandırdığımızda, yaşamı sınav olarak görmeyiz. Sadece temel sorumluluklarımızı yerine getirmek için yaşarız ve yaşamın kutsallığını korumaya çalışırız.',
        }),
      },
      {
        title: t({
          en: 'Is there free will? Is there freedom?',
          tr: 'Özgür irade var mı? Özgürlük var mı?',
        }),
        subtitle: t({
          en: 'An individual’s freedom is determined by the freedom of their surroundings. Since all of our choices are reflections shaped by our environment together with the past, our freedom remains incomplete unless we understand and heal our emotions. In the sight of The God, all the choices we will make are already known. Therefore, life is nothing more than accompanying a shared journey of destiny with our feelings. The consequences of choices we make while ignoring the negativity around us are reflected in our later choices or in future generations. In today’s global system, the fact that [the wealthy are in a position of enslaving our lives](/en/blog/the-criminal-case-of-big-tech-companies) is a general result of citizens not taking responsibility and of careless consumption habits. For this reason, lack of opportunities, diseases and disasters continue to restrict our freedom.',
          tr: "Bireyin özgürlüğü çevresinin özgürlüğü ile belirlenir. Hepimizin seçimleri çevremizin geçmişle birlikte yoğrulan yansımaları olduğu için, hislerimizi anlayarak iyileştirmedikçe özgürlüğümüz eksik kalır. Tanrı'nın nezdinde yapacağımız tüm seçimler önceden bellidir. Bu yüzden, yaşam sadece ortak kader yolculuğuna hislerimizle eşlik etmekten ibarettir. Çevremizdeki olumsuzlukları ihmal ederek yaptığımız seçimlerin cezaları daha sonraki seçimlerimize veya gelecek nesillerimize yansır. Şu anki küresel sistemde [zenginlerin yaşantılarımızı köleleştirmiş pozisyonda olmaları](/tr/blog/buyuk-teknoloji-sirketlerinin-suc-dosyasi), vatandaşların sorumluluk almamaları ve umursamaz tüketme alışkanlığının genel bir sonucudur. Bundan dolayı, fırsat eşitsizlikleri, hastalıklar ve afetler özgürlüğümüzü kısıtlamaya devam ediyor.",
        }),
      },
      {
        title: t({
          en: 'Do sacred (holy) teachings or books have any significance in nature?',
          tr: 'Kutsal öğretilerin veya kitapların doğada bir önemi var mı?',
        }),
        subtitle: t({
          en: 'Every movement (action) we take, every sound we make, every sentence we speak, and every piece of writing we produce is a reflection of God’s wholeness in nature. Just as the writings of any human being are sacred, so too are the writings contained in books considered sacred. No teaching that contradicts the Justice inherent in nature holds any value in the eyes of God. Any action that disrupts the balance of equality and freedom in nature opens up to consequences such as misfortune, illness, and natural disasters.',
          tr: 'Herhangi bir hareketimiz (eylemimiz), çıkardığımız ses, kurduğumuz bir cümle veya yazdığımız bir yazı, Tanrı’nın doğadaki bütünlüğünde birer yansımadır. Herhangi bir insanın yazdığı yazı ne kadar kutsalsa, kutsal varsayılan kitaplardaki yazılar da o kadar kutsaldır. Doğadaki Adalet ile örtüşmeyen hiçbir öğreti Tanrı nazarında değer görmez. Doğadaki eşitlik ve özgürlük dengesini bozan herhangi bir eylem şanssızlık, hastalık ve doğal afetler gibi sonuçlara vesile olur.',
        }),
      },
      {
        title: t({
          en: 'What do concepts like angels, devils, and the like represent in nature?',
          tr: 'Melek, şeytan, vb. kavramlar doğada neyi temsil ediyor?',
        }),
        subtitle: t({
          en: 'The fundamental reasons for mystical characters interpreted similarly in different beliefs are the periodic reflections of the connections communities have established with God. Narratives such as the Antichrist and the Devil are figures invented by kings to prevent the hierarchical system from being exposed. The figure of the Devil was created for immediate accusations, while the figure of the Antichrist was created for long-term accusations. They were used to mislead and accuse because there were many people who trusted the kings. Sooner or later, deceitful actions would be revealed; kingdoms would fall or change hands. Figures invented by kingdoms to avoid negative consequences, shirk responsibility, and place blame were created to decieve and maintain the trust of the people.',
          tr: 'Her farklı inanışta benzer şekilde yorumlanan mistik karakterlerin temel çıkış sebepleri, toplulukların Tanrı ile kurmuş oldukları bağların dönemsel yansımalarıdır. Deccal ve Şeytan gibi anlatımlar hiyerarşik sistemin ifşa olmaması için kralların uydurduğu figürlerdir. Şeytan figürü anlık suçlamalar için, Deccal figürü ise uzun dönem suçlamalar için oluşturulmuştur. Krala güvenenlerin sayısı çok olduğu için hedef şaşırtmak ve suçlamak için kullanılırlardı. Er ya da geç hilekârlıklar açığa çıkarılırdı; krallıklar yok olur veya el değiştirirdi. Krallıkların olumsuz sonuçlardan kaçmak, sorumluluk almamak ve suç atmak için uydurduğu figürler, halkın güvenini yanıltmak ve kaybetmemek için uydurulmuştur.',
        }),
      },
      {
        title: t({
          en: 'What do prophets, great commanders, great thinkers, and the like represent in nature?',
          tr: 'Peygamberler, büyük komutanlar, büyük düşünürler vb. doğada neyi temsil ediyor?',
        }),
        subtitle: t({
          en: 'In nature, either everyone is special or no one is special; this is how things should be. For this reason, justice (balance) within the whole continuously works to correct and diminish negative conditions. Throughout history, all those regarded as exceptional individuals had the same opportunities and chances in nature as everyone else. Their rise to prominence over time was a form of divine support necessary to bring about positive change in their lives and to heal the harmful actions taking place within their communities. \n\nAll leaders who failed to make good use of the opportunities given to them and instead caused harm to other communities eventually faced nature’s justice, just like everyone else, experiencing the suffering they had inflicted upon other living beings. No living being receives special treatment. Today, the majority of people possess greater opportunities and abilities than all those who were regarded as exceptional in the past. Anyone who wishes to take responsibility for improving a community can receive similar forms of divine support.\n\nThe challenges we take responsibility for are difficult because of choices made before us or because necessary actions have been postponed. However, no matter how difficult an issue may be, nothing is impossible with divine support. We must have complete faith in God and never give up.\n\nIn nature, concepts such as reason and intelligence have no inherently special value; they are simply abilities (creativity) bestowed upon us as forms of divine support. Since the consequences of our actions in nature are reflected back upon us, using these abilities for harmful purposes also leads to negative consequences.',
          tr: "Doğada ya herkes özeldir ya da hiç kimse özel değildir; olması gereken budur. Bu yüzden bütünlük içindeki adalet (denge) olumsuzlukları sürekli törpüler. Tarihte özel olarak yorumlanan tüm insanlar, diğer insanlar gibi doğada eşit fırsatlara ve şanslara sahiplerdi. Zaman içinde onların ön plana çıkmaları, yaşadıkları ve etraflarındaki topluluklar içindeki kötü eylemlerin iyileşmesi için gerekli olan ilahi takviyelerdi.\n\nKendilerine verilen şansı iyi değerlendirmeyerek başka topluluklara zarar veren tüm liderler, herkes gibi doğanın adaletiyle yüzleşerek diğer canlılara verdikleri acıyı yaşadılar. Hiçbir canlı özel muamele görmez. Günümüzdeki insanların çoğunluğu, geçmişte özel olarak görülen tüm insanlardan daha fazla şansa ve yeteneklere sahipler. Sorumluluk alarak herhangi bir toplumu iyileştirmek isteyen herkes benzer ilahi takviyeleri kazanabilir.\n\nSorumluluk alacağımız konunun zorluğu, bizden önce yapılan seçimlerden veya gerçekleştirilmesi gereken eylemlerin ertelenmesinden dolayıdır. Fakat herhangi bir konu ne kadar zor olursa olsun, ilahi takviyeler eşliğinde hiçbir konu imkansız değildir. Tanrı'ya olan inancımızın tam olması ve pes etmememiz gerekir.\n\nDoğada, akıl veya zekâ tanımlarının aslında özel bir değeri yoktur; her biri ilahi takviyeler olarak yetenek (yaratıcılık) şeklinde bahşedilmişlerdir. Doğada gerçekleştirdiğimiz eylemlerin sonuçları bize geri yansıdığı için yetenekleri olumsuz olarak kullanmanın sonucu da olumsuz olur.",
        }),
      },
      {
        title: t({
          en: 'What do great miracles, great curses, and the like represent in nature?',
          tr: 'Büyük mucizeler, büyük lanetler vb. doğada neyi temsil ediyor?',
        }),
        subtitle: t({
          en: 'We need to examine the factors that we interpret as miracles and curses. An event that is a miracle for you may be a curse for someone else. Even today, many similar miracles or curses exist. When the justice of nature is about to take place, the way people who possess divine support (abilities) perceive coincidences and convey them to the public is interpreted as a miracle. In this way, they gain recognition within or around communities. All communities that continue to use miracles (reward) only for themselves and, by moving away from goodness, harm other beings have to face curses (negative consequences, punishments) in nature. The concept of *coincidence* mentioned in the journey of destiny is an incomplete notion that emerged over time due to our inability to resolve cause-and-effect relationships in nature.',
          tr: 'Mucize ve lanet olarak yorumladığımız faktörleri incelememiz gerekir. Sizin için mucize olan bir vaka, başkası için bir lanet olabilir. Bugün de benzer birçok mucize veya lanet mevcuttur. Doğanın adaletinin gerçekleşeceği zamanlarda ilahi takviyelere (yeteneklere) sahip olan insanların tesadüfleri hissederek halka aktarış biçimleri mucize olarak yorumlanır. Böylece topluluklar içinde veya etraflarında bilinirlik kazanırlar. Mucizeleri (ödül) sadece kendileri için kullanmaya devam edip iyilikten uzaklaşarak başka canlılara zarar veren tüm topluluklar, doğadaki lanetlerle (olumsuz sonuçlarla, cezalarla) karşılaşmak zorunda kalırlar. Kader yolculuğunda bahsi geçen *tesadüf* anlayışı, doğadaki neden-sonuç ilişkilerini çözememekten dolayı zaman içinde oluşan eksik bir kavramdır.',
        }),
      },
      {
        title: t({
          en: 'What do jinn, unseen beings, speaking with the dead, and similar things represent in nature?',
          tr: 'Cinler, görülmeyen varlıklar, ölülerle konuşmak vb. doğada neyi temsil ediyor?',
        }),
        subtitle: t({
          en: 'As can be understood through the Principle of Wholeness in our teachings, everyone has a direct deep connection with nature through The God. The transformations, developments, or awakenings in our feelings in response to what happens around us reflect our manner of interaction with nature. The fact that the journey of destiny is independent of time and space leads to many experiences being repeated in similar cycles. Therefore, the behavior of a person from the past or the future is reflected in our current choices. Every event that we feel but cannot see aims to educate us about our interactions with nature (our environment). The existence and choices of the living beings around us are reflected in the feelings within our bodies. If we can interpret our feelings through our shared life experience, we can easily understand that our feelings aim to offer guidance rather than harm us. Because people in the past interpreted their responsibilities in nature through individual perspectives, they found it more accurate to explain their experiences through figures of invisible beings (jinn, demons, etc.). In some cases, spiritual leaders were deceived through scientific means, preventing their communities from recognizing the truths in nature.',
          tr: 'Öğretilerimizdeki Bütünlük ilkesi ile anlayabileceğimiz üzere, herkesin Tanrı aracılığıyla doğayla olan doğrudan derin bir bağı vardır. Çevremizdeki yaşananlara yönelik hislerimizdeki dönüşümler, gelişimler veya uyarılışlar doğa ile olan etkileşim biçimimizi yansıtır. Kader yolculuğunun zamandan ve mekandan bağımsız olması, birçok yaşantının benzer döngülerde tekrarlanıyor olmasına vesile olur. Bu yüzden, geçmişteki veya gelecekteki bir insanın davranış biçimi güncel seçimlerimize yansır. Hissettiğimiz fakat göremediğimiz her vaka bize doğayla (çevremizle) olan etkileşimlerimize yönelik eğitim vermeyi amaçlar. Çevremizdeki canlıların varlıkları ve seçimleri vücudumuzdaki hislere yansırlar. Eğer hislerimizi ortak yaşam tecrübemizle yorumlayabilirsek, hislerimizin bize zarar vermekten ziyade rehberlik sunmayı amaçladıklarını kolaylıkla anlayabiliriz. Geçmişteki insanlar doğadaki sorumluluklarını bireysel bakış açılarıyla yorumladıkları için, yaşadıklarını görünmez canlı figürleriyle (cin, kötü ruhlar, vb.) açıklamayı daha doğru buldular. Bazı durumlarda ise ruhani liderlerin bilimsel yollarla kandırılmaları toplumun doğadaki gerçekleri görmelerini engelledi.',
        }),
      },
      {
        title: t({
          en: 'What do special days, zodiac signs, and the like represent in nature?',
          tr: 'Özel günler, burçlar vb. doğada neyi temsil ediyor?',
        }),
        subtitle: t({
          en: 'In fact, there is no such concept as time in the universe. What gives us the feeling of time in nature is the time it takes for the Earth to complete one orbit around the Sun (or the Sun to complete one orbit around the Earth). The ways people interpret time for their societies are shaped by their lifestyles. It is unknown whether the distances or speeds of the planets have changed throughout history. Different meanings are assigned to days so that periodically experienced miracles can spread throughout society and/or so that relationships can be kept in memory. All of our spiritual states change fluidly at different times throughout the day. Naturally, every person experiences the characteristics of every zodiac sign that has come down from the past to the present within a year (sometimes even within a single day).\n\nAs the details in our lives increase, the frequency with which we experience the feelings attributed to zodiac signs increases. Predictions about zodiac signs show similarities to the results reached through tarot readings. The definitions that shape the minds of societies can take on different meanings, change, or evolve over time in relation to the realities of Justice in Nature. Special days are deceiving designations invented by a hierarchical system to create a sense of unity within society. In fact, they stem from a management approach that conceals the truth that every day should be special.',
          tr: 'Aslında evrende zaman diye bir kavram yoktur. Doğada zaman kavramını hissettiren ise dünyanın güneş etrafındaki (veya güneşin dünya etrafında) turunu tamamladığı süreden ibarettir. Gezegenlerin tarih boyunca mesafelerinde veya hızlarında değişiklik yaşanıp yaşanmadığı bilinmiyor. İnsanların toplumlarına yönelik zamanı yorumlama biçimleri yaşam tarzlarına göre şekil alır. Dönemsel olarak yaşanan mucizelerin toplum geneline yayılması ve/veya ilişkilerin hafızada tutulması için günlere farklı anlamlar yüklenir. Hepimizin ruhsal durumu gün içerisinde farklı zamanlarda akışkan bir biçimde değişiklikler gösterir. Haliyle her insan geçmişten günümüze gelen her burcun özelliğini bir yıl içerisinde (bazen bir gün içerisinde) yaşar.\n\nYaşantımızdaki detaylar arttıkça, burçlara yönelik atfedilen hisleri yaşama sıklığımız artar. Burçlara yönelik tahminler tarot falıyla ulaşılan sonuçlarla benzerlik gösterir. Toplumların zihnini şekillendiren tanımlamalar Doğadaki Adalet gerçeğine göre zaman içinde farkı anlamlara bürünebilir, değişebilir veya gelişebilir. Özel günler, hiyerarşik bir sistemin toplumda birliği sağlamak için uydurduğu tanımlamalardır. Aslında her günün özel olması gerektiği gerçeğini saklayan bir yönetim anlayışından kaynaklanırlar.',
        }),
      },
      {
        title: t({
          en: 'What do prayer, the evil eye, and the like represent in nature?',
          tr: 'Dua, nazar vb. doğada neyi temsil ediyor?',
        }),
        subtitle: t({
          en: 'Every production is the reflection of any environment and carry the surrounding emotions with them. No text that is regarded as sacred has the power to prevent the punishment that would arise from a negative action. Prayers have no significance; negative actions must be corrected. If reading or reciting a text leads to positive feelings in its surroundings, this is not because the text is sacred; rather, the self and intention of the person reading it are reflected in the surrounding experience. Singing a song and reciting prayers are similar actions. What is commonly referred to in society as the evil eye is the reflection of a negative action back into our feelings. Therefore, we fall into the notion of the evil eye not because we are *very talented*, but because we have carried out a negative action or because of negative events happening around us.',
          tr: 'Herhangi bir üretim çevresinin birer yansımasıdır ve etrafındaki hisleri beraberinde taşır. Kutsal olarak atfedilen herhangi bir metnin olumsuz bir eylemden dolayı açığa çıkacak olan cezayı engelleme özelliği yoktur. Duaların hiçbir önemi yoktur; olumsuz eylemlerin düzeltilmesi gerekir. Eğer bir metnin okunması veya söylenmesi çevresinde olumlu hisler yaşanmasına vesile oluyorsa, bu durum okunan metnin kutsal olmasından dolayı değildir; metni okuyan kişinin benliği ve niyeti çevresindeki yaşantıya yansır. Şarkı söylemek ve dua okumak benzer eylemlerdir. Toplum genelinde sıkça dile getirilen nazar ise gerçekleştirilen olumsuz bir eylemin hislerimize geri yansıyor olmasıdır. Haliyle *çok yetenekli* olduğumuz için değil, olumsuz bir eylem gerçekleştirdiğimiz için veya çevremizde yaşanan olumsuzluklardan dolayı nazar olgusuna kapılırız.',
        }),
      },
      {
        title: t({
          en: 'What do concepts like halal, haram, slavery, zakat, charity represent in nature?',
          tr: 'Helal, haram, köle, zekat, sadaka vb. kavramlar doğada neyi temsil ediyor?',
        }),
        subtitle: t({
          en: "We should try to understand all living beings through our common health by placing the life that is sacred to God at the center of our lives. A being in nature can be considered halal if it does not harm our health. A being that harms our health can be considered haram. An action or substance that harms the health of only one person or society may be beneficial to another person's health. Behaviors that were defined as haram by some leaders in the past may have only emerged from the punishments given to them due to their own actions.\n\nMaking any living being a slave or seeing it as a slave is against the life that is sacred to God. Therefore, any text (law, zakat, charity, etc.) that tries to explain how slaves should be treated is naturally not in accordance with the truth of divine justice in nature. All laws or rules that do not advocate equality are interpretations imposed by the rulers of that time and are not divine (fair). The diseases or natural disasters that occur in our bodies as a result of disrespect for life provide the necessary justice. In the current system, since everyone is sick, we can actually understand that every bite is haram.",
          tr: "Tanrı'nın kutsalı olan yaşamı hayatımızın merkezine alarak ortak sağlığımız üzerinden tüm canlıları anlamaya çalışmalıyız. Doğadaki bir varlık sağlığımıza zarar vermiyorsa helal olarak görülebilir. Sağlığımıza zarar veren bir varlık ise haram olarak görülebilir. Sadece bir kişinin veya toplumun sağlığına zarar veren bir eylem veya madde, başka birinin sağlığına iyi geliyor olabilir. Geçmişte bazı liderler tarafından haram olarak tanımlanan davranışlar, o liderlerin kendi tavırlarından dolayı sadece kendilerine verilen cezalardan açığa çıkmış olabilir.\n\nHerhangi bir canlıyı köle yapmamız veya köle görmemiz Tanrı'nın kutsalı olan yaşama karşı çıkmaktır. Bu yüzden içinde köleye nasıl davranılması gerektiğini açıklamaya çalışan (kanun, zekat, sadaka, vs.) herhangi bir metin doğal olarak Tanrı'nın doğadaki adalet gerçeğine uygun değildir. Eşitliği savunmayan tüm kanunlar veya kurallar o dönemin yöneticileri tarafından konulan ve ilahi (adil) olmayan yorumlamalardır. Yaşama duyulmayan saygının karşılığında vücudumuzda oluşan hastalıklar veya doğal afetler gereken adaleti sağlar. Şu anki sistemde herkes hasta olduğu için aslında her lokmanın haram olduğunu anlayabiliyoruz.",
        }),
      },
      {
        title: t({
          en: 'What does fasting represent in nature?',
          tr: 'Oruç tutmak doğada neyi temsil ediyor?',
        }),
        subtitle: t({
          en: "Different cultures have different methods of fasting, each with different motivations. Positive aspects include reducing unnecessary consumption and harmful behaviors. In fact, any behavior that does not disrupt freedom and equality in nature is not harmful. Considering the workings of nature, our bodies need fluids to create a cycle that allows harmful substances to be eliminated. If you don't reduce the negative activities you engage in during the day and ensure you get enough fluids, the substances that enter your body along with the products you use can cause permanent damage and harm your health. Therefore, in this period where negative behaviors are increasing in society, the negative effects of fasting may be even greater. You need to observe your own body to assess this situation. From the perspective of the principle of Wholeness in Nature, the mental and physical problems (needs) you experience while fasting are reflected in your environment; therefore, fasting is a harmful act (choice) for everyone.",
          tr: 'Farklı kültürlerde farklı oruç tutma yöntemleri bulunuyor. Her bir yöntemin farklı motivasyonları bulunuyor. Olumlu yanları gereksiz tüketimi ve zararlı davranışları azaltmak olarak görülebilir. Aslında doğadaki özgürlüğü ve eşitliği bozmayacak herhangi bir davranış zararlı değildir. Doğanın işleyişi göz önünde bulundurulduğunda, vücudumuza giren olumsuz bir maddenin vücudumuzdan atılabilmesi için vücudumuzdaki döngüyü oluşturacak sıvıya ihtiyaç duyulur. Gün içerisinde yaşadığınız olumsuz eylemleri azaltmaz ve gerekli sıvı ihtiyacını karşılamazsanız, kullandığınız ürünlerle birlikte vücudunuza giren maddeler kalıcı hasarların oluşmasına vesile olarak sağlığınıza zarar verebilir. Haliyle olumsuz eylemlerin toplum genelinde arttığı bu dönemde tutulan oruçların yarattığı olumsuzluklar daha fazla olabilir. Doğadaki Bütünlük ilkesi doğrultusunda bakıldığında, oruç tutarken yaşadığınız zihinsel ve bedensel sorunlar (ihtiyaçlar) bulunduğunuz çevreye yansıdığı için, oruç tutmak herkes için zararlı bir eylemdir (seçimdir).',
        }),
      },
      {
        title: t({
          en: 'Do animals exist for our service? Why can some animals be eaten while others cannot?',
          tr: 'Hayvanlar bizim hizmetimiz için mi varlar? Neden bazı hayvanlar yenebiliyor, bazıları yenemiyor?',
        }),
        subtitle: t({
          en: 'Eating any animal is not permissible, and it is a choice that goes against the laws of nature. Torturing or killing any living being is an act committed against what is sacred to The God. In the past, because communities wanted to protect certain animals from other animals, they regarded those animals as sacred. Making animals carry loads in order to escape physical labor is a choice that weakens a society’s overall immunity and drains its energy. The negativity in the choices made is reflected back as natural disasters or social chaos. If we cannot perform an action without torturing another animal, then we do not need to perform that action. Protecting the health of other animals leads us to be more resilient and stronger. The reason we use animal skins to keep warm is, in fact, that we are killing animals. Valuing each other’s vitality helps our body temperature and the Earth’s temperature reach healthier conditions.',
          tr: "Hiçbir hayvanı yememiz serbest değil ve doğanın kanunlarına aykırı bir seçimdir. Herhangi bir canlıya işkence etmek veya öldürmek Tanrı'nın kutsalına karşı yapılan bir eylemdir. Geçmişte bazı hayvanları diğer hayvanlardan korumak istedikleri için, topluluklar o hayvanları kutsal olarak gördüler. Yük gücünden kurtulmak için hayvanlara yük taşıtmak toplumun genel bağışıklığını azaltan ve enerjisini tüketen bir seçimdir. Yapılan seçimlerdeki olumsuzluklar doğal afet veya toplumsal kaos olarak geri yansır. Herhangi bir eylemi başka bir hayvana işkence yapmadan yapamıyorsak, o eylemin yapılmasına ihtiyacımız yoktur. Diğer havyanların sağlığını korumak daha dirençli ve kuvvetli olmamıza vesile olur. Hayvanların derilerini ısınmak için kullanılıyor olmamızın nedeni, aslında hayvanları öldürüyor olmamızdır. Birbirimizin canlılığına önem vermemiz, vücut ısımızın ve dünyanın sıcaklığının olumlu sağlık koşullarına ulaşmasına vesile olur.",
        }),
      },
      {
        title: t({
          en: "In your writings, it's said that no living creature can harm another without reason in nature. Then why are some animals that are specially bred allowed to be slaughtered?",
          tr: 'Doğada hiçbir canlının diğer canlıya sebepsiz yere zarar veremeyeceğini yazmışsınız. Öyleyse özel olarak beslenen hayvanlar neden kesilebiliyorlar?',
        }),
        subtitle: t({
          en: "By observing human life and how animals hunt each other, we've realized that no living creature can harm another without reason. There are still some things that aren't fully understood. For example, I could mention cows harming insects, but that would be a hypothetical answer. I believe we'll find the complete answer to this question in the future. The correct answer is: I don't know.",
          tr: 'İnsanların yaşantılarını ve hayvanların birbirlerini avlama yöntemlerini gözlemleyerek, herhangi bir canlının diğer canlıya sebepsiz yere zarar veremediğini fark ettik. Henüz tam olarak anlaşılmayan bazı durumlar mevcut. Örnek olarak, ineklerin böceklere zarar vermesini yazabilirim fakat uydurma bir cevap olur. Bu sorunun tam cevabını ilerleyen zamanlarda bulabileceğimizi düşünüyorum. Doğru cevap: Bilmiyorum.',
        }),
      },
      {
        title: t({
          en: 'Where might we be going?',
          tr: 'Nereye gidiyor olabiliriz?',
        }),
        subtitle: t({
          en: 'In light of the current teachings we have reached, it seems easy to build a future in which no living being becomes ill, as our actions are corrected across society. In a social order where no being is sick, we would reach a way of life in which only aging would be seen as an illness (or a negative condition). What later generations who reach that point would need to think about is how they can live longer through natural means, or how they might not die at all. Alongside these realities, we have a vision: Within the understanding of the Wholeness in Nature, living beings will be able to easily shape each other/their environment and acquire a timeless mental structure (such as remembering every memory). To bring this  vision to reality, all of humanity needs to attain divine awareness.',
          tr: 'Ulaştığımız güncel öğretilerin ışığında, eylemlerimizin toplum genelinde düzeltilmesiyle birlikte hiçbir canlının hasta olmayacağı bir gelecek inşa etmemiz kolay gözüküyor. Hiçbir canlının hasta olmadığı bir sosyal düzende, sadece yaşlanmanın hastalık (veya olumsuzluk) olarak görüleceği bir yaşam tarzına kavuşmuş oluruz. O noktaya ulaşan sonraki nesillerin düşünmesi gereken husus ise doğal yollarla nasıl daha uzun ömürlü olabilecekleri veya hiç ölmeyecekleri olur. Bu gerçeklerin yanında bir öngörümüz var: Doğadaki Bütünlük kapsamında canlılar birbirlerini/çevrelerini kolayca şekillendirebilecek ve zamandan bağımsız bir zihinsel yapıya (her hatırayı hatırlamak gibi) kavuşabilecekler. Bu öngörüyü gerçeğe ulaştırmak için tüm insanlık olarak ilahi farkındalığa kavuşulması gerekiyor.',
        }),
      },
    ],
    contact: t({
      en: 'You can send an e-mail to [info@1234s.org](mailto:info@1234s.org) to understand Logical Spirituality in depth and find answers to your questions. We continue to improve our teachings after each question or debate.',
      tr: "Mantıksal Maneviyat'ın detaylarını daha iyi anlamak ve sorularınıza cevap bulmak için [bilgi@1234s.org](mailto:bilgi@1234s.org) adresine e-posta gönderebilirsiniz. Her sorulan soruyla veya tartışmayla birlikte öğretilerimizi geliştirmeye devam ediyoruz.",
    }),
  },
} satisfies Dictionary<FAQContent>;

export default pageContent;
