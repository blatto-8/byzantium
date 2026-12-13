const PEOPLE_DB = {
    "constantius-chlorus": {
        id: "constantius-chlorus",
        name: "I. Constantius Chlorus",
        reign: "293 — 306",
        dynasty: "Konstantin",
        capital: "Trier / Eboracum (York)",
        isEmperor: true,
        showInEmperorsList: false,
        title: "Batı Augustus'u & Konstantin Hanedanı'nın Atası",
        summary: "Diocletianus'un Tetrarşi sisteminde Batı'da yükseldi ve Britanya ile Galya'da Roma hakimiyetini sağladı.",
        tags: ["Tetrarşi", "Britanya", "Konstantin"],
        parent: null,
        children: [
            { id: "konstantinos-1", name: "I. Konstantinos" },
            { id: "julius-constantius", name: "Julius Constantius" }
        ],
        bio: "Diocletianus'un kurduğu Tetrarşi sisteminde Batı'nın Caesar'ı, 305'te ise Augustus'u oldu. Britanya ve Galya'da Roma hakimiyetini yeniden tesis etti. 25 Temmuz 306'da Eboracum'da (York) öldüğünde birlikleri oğlu Konstantinos'u imparator ilan etti.",
        events: [
            "296 yılında ayrılıkçı Britanya eyaletini yeniden Roma yönetimine bağladı.",
            "Diocletianus'un Hristiyanlara yönelik büyük zulüm fermanlarını kendi yönetim bölgesinde en hafif şekilde uyguladı."
        ]
    },
    "konstantinos-1": {
        id: "konstantinos-1",
        name: "I. Konstantinos (Büyük)",
        reign: "306 — 337",
        dynasty: "Konstantin",
        capital: "Konstantinopolis (Nova Roma)",
        isEmperor: true,
        showInEmperorsList: true,
        title: "İlk Hristiyan İmparator & Nova Roma'nın Kurucusu",
        summary: "306'da Britanya'da Augustus ilan edildi. Altı yıllık iç savaşın ardından 312 Milvian Köprüsü Zaferi ile Batı'yı, 324'te Licinius'u yenerek Doğu'yu aldı. 330'da Byzantion'u yeni başkent ilan etti.",
        tags: ["Nova Roma", "Milvian Köprüsü", "Solidus"],
        parent: { id: "constantius-chlorus", name: "I. Constantius Chlorus" },
        children: [
            { id: "konstantios-2", name: "II. Konstantios" },
            { id: "julianus", name: "Julianus" }
        ],
        bio: "306 yılında babası Constantius Chlorus'un Britanya'da ölümü üzerine askerleri tarafından Augustus ilan edildi. Altı yıl süren iktidar mücadelesinin ardından 28 Ekim 312'de Milvian Köprüsü Savaşı'nda Maxentius'u yenerek Batı'ya hakim oldu. 324'te doğudaki ortağı Licinius'u bertaraf edip tüm Roma dünyasını birleştirdi ve 11 Mayıs 330'da Byzantion'u \"Nova Roma\" adıyla yeni başkent ilan etti.",
        events: [
            "313 Milano Fermanı ile Hristiyanlığa imparatorluk genelinde serbestlik tanıdı.",
            "325 Birinci İznik Konsili'ni toplayarak kilise doktrinini devlet himayesine aldı.",
            "Yüksek saflıktaki Solidus altın sikkesini tedavüle sokarak Akdeniz ekonomisine yüzyıllar sürecek istikrar kazandırdı."
        ]
    },
    "julius-constantius": {
        id: "julius-constantius",
        name: "Julius Constantius",
        reign: "ö. 337",
        dynasty: "Konstantin",
        capital: "Konstantinopolis",
        isEmperor: false,
        showInEmperorsList: false,
        title: "Konsül & Patricius",
        summary: "I. Constantius Chlorus'un oğlu, I. Konstantinos'un üvey kardeşi ve İmparator Julianus'un babası.",
        tags: ["Konstantin Hanedanı", "337 Tasfiyesi"],
        parent: { id: "constantius-chlorus", name: "I. Constantius Chlorus" },
        children: [
            { id: "julianus", name: "Julianus" }
        ],
        bio: "I. Constantius Chlorus'un ikinci eşi Theodora'dan doğan oğlu ve I. Konstantinos'un üvey kardeşidir. 335 yılında konsüllük yaptı. 337'de I. Konstantinos'un ölümünün ardından yeğeni II. Konstantios'un tahtı sağlama almak için giriştiği saray tasfiyesinde öldürüldü; küçük oğlu Julianus ise sağ kurtuldu.",
        events: [
            "337 saray katliamında öldürülmesi, oğlu Julianus'un Hristiyan saray çevresine derin bir öfke duymasına yol açtı."
        ]
    },
    "konstantios-2": {
        id: "konstantios-2",
        name: "II. Konstantios",
        reign: "337 — 361",
        dynasty: "Konstantin",
        capital: "Konstantinopolis / Antakya",
        isEmperor: true,
        showInEmperorsList: true,
        title: "Doğu'nun Hakimi & Tek İmparator",
        summary: "I. Konstantinos'un hayatta kalan ortanca oğlu. 337 paylaşımında Doğu eyaletlerini aldı, kardeşlerinin ölümünden sonra 353'te imparatorluğu tek başına yönetti. Sasani Kralı II. Şapur'a karşı doğu sınırını savundu.",
        tags: ["Sasani Savaşları", "Arianizm", "Tek Hükümdar"],
        parent: { id: "konstantinos-1", name: "I. Konstantinos" },
        children: [
            { id: "julianus", name: "Julianus" }
        ],
        bio: "I. Konstantinos'un hayatta kalan ortanca oğludur. 337'deki kanlı saray tasfiyesinin ardından kardeşleri II. Konstantinos ve Constans ile imparatorluğu paylaştı; Doğu eyaletlerini aldi. Kardeşlerinin ölümü ve gaspçı Magnentius'un 353'te yenilmesiyle imparatorluğun tek hakimi oldu. Saltanatının büyük bölümünü Antakya'da kalarak Sasani Kralı II. Şapur'un saldırılarını durdurmakla geçirdi.",
        events: [
            "344 Singara ve 359 Amida kuşatmalarında Sasanilere karşı zorlu sınır savunması yürüttü.",
            "Hristiyanlık içinde Arianizm mezhebini destekleyerek İznik yanlısı piskoposlarla sert çatışmalara girdi.",
            "361 yılında Batı'da isyan eden kuzeni Julianus'un üzerine yürürken Kilikya'da hastalanarak öldü."
        ]
    },
    "julianus": {
        id: "julianus",
        name: "Julianus (Dönek / Apostata)",
        reign: "361 — 363",
        dynasty: "Konstantin",
        capital: "Konstantinopolis",
        isEmperor: true,
        showInEmperorsList: true,
        title: "Son Pagan İmparator & Filozof Asker",
        summary: "I. Konstantinos'un yeğeni. Galya'da Alamanlara karşı kazandığı zaferlerin ardından ordusu tarafından Augustus ilan edildi. Hristiyanlığın yükselişini durdurup eski pagan kültlerini canlandırmaya çalıştı; İran seferinde öldü.",
        tags: ["Galya Seferi", "Pagan Restorasyonu", "Samarra"],
        parent: { id: "julius-constantius", name: "Julius Constantius" },
        children: [
            { id: "jovianus", name: "Jovianus" }
        ],
        bio: "I. Konstantinos'un üvey kardeşi Julius Constantius'un oğludur. 337 katliamından sağ kurtulduktan sonra Atina'da klasik Yunan felsefesi eğitimi aldı. II. Konstantios tarafından Galya'ya Caesar olarak gönderildi ve 357 Argentoratum (Strazburg) Savaşı'nda Alamanları ezdi. 360'ta askerleri tarafından Paris'te Augustus ilan edildi ve 361'de tek imparator oldu.",
        events: [
            "Hristiyanlığın devlet ayrıcalıklarını kaldırıp eski Roma-Yunan pagan tapınaklarını ve okullarını yeniden açtı.",
            "363 baharında büyük bir orduyla Sasani başkenti Ktesiphon üzerine yürüdü; geri çekilme sırasında Samarra yakınlarında mızrak yarasıyla hayatını kaybetti."
        ]
    },
    "jovianus": {
        id: "jovianus",
        name: "Jovianus",
        reign: "363 — 364",
        dynasty: "Hanedansız",
        capital: "Konstantinopolis",
        isEmperor: true,
        showInEmperorsList: true,
        title: "Geçiş Dönemi İmparatoru",
        summary: "Julianus'un Mezopotamya'da ölümü üzerine orduyu kuşatmadan kurtarmak için seçildi. Sasanilerle ağır toprak tavizleri içeren bir barış imzaladı ve Konstantinopolis'e ulaşamadan yolda hayatını kaybetti.",
        tags: ["363 Barışı", "Nisibis Kaybı", "İznik İnancı"],
        parent: { id: "julianus", name: "Julianus" },
        children: [
            { id: "valens", name: "Valens" }
        ],
        bio: "İmparatorluk muhafız birliği (Protectores Domestici) komutanıydı. Julianus'un İran topraklarının derinliklerinde varissiz ölmesi üzerine ordu tarafından acilen imparator seçildi. Açlık ve Sasani kuşatması altındaki orduyu kurtarmak için II. Şapur ile ağır şartlı bir barış imzaladı.",
        events: [
            "363 barışıyla stratejik Nisibis (Nusaybin) ve Singara kaleleri ile Dicle ötesindeki beş eyaleti Sasanilere bıraktı.",
            "Julianus'un pagan yasalarını iptal edip Hristiyanlığa eski statüsünü iade etti; 364 Şubat'ında Dadastana'da konaklarken öldü."
        ]
    },
    "valens": {
        id: "valens",
        name: "Valens",
        reign: "364 — 378",
        dynasty: "Valentinianus",
        capital: "Konstantinopolis",
        isEmperor: true,
        showInEmperorsList: true,
        title: "Hadrianopolis (Edirne) Mağlubu",
        summary: "Batı'yı alan ağabeyi I. Valentinianus tarafından Doğu Augustus'u atandı. Hun baskısından kaçan Vizigotların Tuna'yı geçmesine izin verdi ancak kötü yönetim isyana yol açtı; 378 Edirne Savaşı'nda ordusuyla birlikte yok oldu.",
        tags: ["378 Edirne Savaşı", "Vizigotlar", "Su Kemeri"],
        parent: { id: "jovianus", name: "Jovianus" },
        children: [
            { id: "theodosius-1", name: "I. Theodosius" }
        ],
        bio: "Ordu tarafından secilen ağabeyi I. Valentinianus Batı'yı alırken Valens'i Doğu Augustus'u olarak atadı. Başkentte Procopius isyanını bastırdı ve Konstantinopolis'in su sorununu çözen Valens Su Kemeri'ni tamamlattı. 376'da Hunların önünden kaçan Vizigotların Trakya'ya yerleşmesine izin verdi ancak eyalet valilerinin Gotları sömürmesi büyük bir ayaklanmayı tetikledi.",
        events: [
            "9 Ağustos 378'de Batı'dan gelecek takviye ordusunu beklemeden saldırdığı Hadrianopolis (Edirne) Savaşı'nda Vizigot süvarileri tarafından kuşatıldı.",
            "Doğu Roma ordusunun üçte ikisi imha edildi ve Valens savaş meydanında hayatını kaybetti."
        ]
    },
    "theodosius-1": {
        id: "theodosius-1",
        name: "I. Theodosius (Büyük)",
        reign: "379 — 395",
        dynasty: "Theodosius",
        capital: "Konstantinopolis / Milano",
        isEmperor: true,
        showInEmperorsList: true,
        title: "İmparatorluğu Son Kez Birleştiren Hükümdar",
        summary: "Edirne felaketinden sonra Doğu'yu kurtarmak için tahta çağrıldı. 380 Selanik Fermanı ile İznik Hristiyanlığını devletin tek resmi dini ilan etti. 395'te ölümüyle imparatorluk kesin olarak Doğu ve Batı diye ikiye ayrıldı.",
        tags: ["Selanik Fermanı", "Foederati", "395 Bölünmesi"],
        parent: { id: "valens", name: "Valens" },
        children: [
            { id: "arkadios", name: "Arkadios" }
        ],
        bio: "Edirne felaketinin ardından Batı İmparatoru Gratianus tarafından Doğu'yu kurtarmak üzere tahta çağrıldı. Vizigotları askeri güçle tamamen yok edemeyeceğini görünce 382'de onlara kendi yasalarıyla yaşama ve Roma ordusunda savaşma hakkı (Foederati) tanıdı. Batı'daki gaspçılar Magnus Maximus ve Eugenius'u yenerek 394'te tüm imparatorluğu son kez tek elde topladı.",
        events: [
            "380 Selanik Fermanı ile İznik Konsili Hristiyanlığını imparatorluğun tek resmi dini ilan etti ve pagan tapınaklarini kapattı.",
            "17 Ocak 395'te Milano'da öldüğünde imparatorluğu oğulları Arkadios (Doğu) ve Honorius (Batı) arasında kalıcı olarak paylaştırdı."
        ]
    },
    "arkadios": {
        id: "arkadios",
        name: "Arkadios",
        reign: "395 — 408",
        dynasty: "Theodosius",
        capital: "Konstantinopolis",
        isEmperor: true,
        showInEmperorsList: true,
        title: "395 Bölünmesi Sonrası İlk Doğu İmparatoru",
        summary: "I. Theodosius'un büyük oğlu. 395'te kardeşi Honorius Batı'yı alırken Arkadios Doğu tahtına oturdu. Hükümdarlığı güçlü saray nazırları (Rufinus, Eutropius) ve İmparatoriçe Eudoksia'nın nüfuzu altında geçti.",
        tags: ["Rufinus", "Alarik Krizi", "395 Sonrası"],
        parent: { id: "theodosius-1", name: "I. Theodosius" },
        children: [
            { id: "theodosius-2", name: "II. Theodosius" },
            { id: "pulcheria", name: "Aelia Pulcheria" }
        ],
        bio: "I. Theodosius'un büyük oğludur. 395'te tahta geçtiğinde henüz 17 yaşındaydı ve devlet yönetimi sırasıyla Praetorian Prefekti Rufinus, hadım nazır Eutropius ve eşi İmparatoriçe Aelia Eudoksia'nın elinde kaldı. Batı'daki naip Stilicho ile yaşanan rekabet, Alarik komutasındaki Vizigotların Balkanlar'ı yağmalamasına zemin hazırladı.",
        events: [
            "400 yılında Konstantinopolis'i ele geçirmeye çalışan Got general Gainas'ın birlikleri halk ayaklanmasıyla şehirden atıldı.",
            "İmparatoriçe Eudoksia ile çatışan İstanbul Patriği İoannis Hrisostomos sürgüne gönderildi."
        ]
    },
    "theodosius-2": {
        id: "theodosius-2",
        name: "II. Theodosius",
        reign: "408 — 450",
        dynasty: "Theodosius",
        capital: "Konstantinopolis",
        isEmperor: true,
        showInEmperorsList: true,
        title: "Theodosios Surları & Hukuk Derleyicisi",
        summary: "Yedi yaşında tahta çıktı. Naibi Anthemius döneminde Konstantinopolis'i bin yıl koruyacak ünlü kara surları inşa edildi. Roma yasalarını Codex Theodosianus adıyla toplattı; Attila'ya ağır yıllık haraçlar ödedi.",
        tags: ["Theodosios Surları", "Codex Theodosianus", "Attila"],
        parent: { id: "arkadios", name: "Arkadios" },
        children: [
            { id: "markianos", name: "Markianos" }
        ],
        bio: "Babası Arkadios öldüğünde henüz yedi yaşındaydı. Saltanatının ilk yıllarında yetenekli devlet adamı Anthemius ve ablası Pulcheria devleti başarıyla yönetti. Savaşçı bir hükümdar olmaktan ziyade bilime ve hat sanatına meraklıydı; 425'te Konstantinopolis Yüksek Okulu'nu (Pandidakterion) kurdurdu.",
        events: [
            "413'te tamamlanan üç katmanlı Theodosios Surları, Konstantinopolis'i 1453'e kadar karadan ele geçirilemez kıldı.",
            "438'de I. Konstantinos'tan itibaren çıkarılan tüm imparatorluk yasalarını Codex Theodosianus adı altında derletti.",
            "Attila komutasındaki Avrupa Hunlarının Balkan seferleri karşısında barışı korumak için ağır yıllık altın haraçları ödemek zorunda kaldı."
        ]
    },
    "pulcheria": {
        id: "pulcheria",
        name: "Aelia Pulcheria",
        reign: "399 — 453",
        dynasty: "Theodosius",
        capital: "Konstantinopolis",
        isEmperor: false,
        showInEmperorsList: false,
        title: "Augusta & Doğu Roma Naibesi",
        summary: "Arkadios'un kızı, II. Theodosius'un ablası ve Markianos'un eşi olarak hanedanın meşruiyetini taşıdı.",
        tags: ["Augusta", "451 Kadıköy", "Theodosius"],
        parent: { id: "arkadios", name: "Arkadios" },
        children: [
            { id: "markianos", name: "Markianos" }
        ],
        bio: "İmparator Arkadios'un kızı ve II. Theodosius'un ablasıdır. Henüz 15 yaşındayken Augusta ilan edilerek küçük kardeşi II. Theodosius'un naipliğini üstlendi ve sarayda manastır disiplini kurdu. 450'de kardeşi varissiz ölünce tecrübeli komutan Markianos ile evlenerek Theodosius Hanedanı'nın meşruiyetini ona aktardı.",
        events: [
            "431 Efes Konsili ve 451 Kadıköy Konsili'nin toplanmasında belirleyici siyasi rol oynadı.",
            "450 yılında Markianos'u tahta çıkararak Doğu Roma'nın Hun haracından kurtulmasını sağladı."
        ]
    },
    "markianos": {
        id: "markianos",
        name: "Markianos",
        reign: "450 — 457",
        dynasty: "Theodosius",
        capital: "Konstantinopolis",
        isEmperor: true,
        showInEmperorsList: true,
        title: "Kadıköy Konsili & Hazine Reformcusu",
        summary: "II. Theodosius'un kız kardeşi Pulcheria ile evlenerek tahta geçti. Hun kralı Attila'ya ödenen haracı kesti, 451 Kadıköy Konsili'ni topladı ve öldüğünde hazinede muazzam bir altın rezervi bıraktı.",
        tags: ["451 Kadıköy Konsili", "Attila'ya Ret", "Altın Rezervi"],
        parent: { id: "pulcheria", name: "Aelia Pulcheria" },
        children: [
            { id: "leon-1", name: "I. Leon" }
        ],
        bio: "Trakyalı tecrübeli bir subay ve senatördü. II. Theodosius'un varis bırakmadan ölmesi üzerine imparatorun ablası Pulcheria ile ismen evlenerek meşruiyet kazandı ve tahta oturdu. Doğu Roma'yı iç siyaset ve mali disiplin odaklı yöneterek Batı Roma'nın çöküşüne karşı Doğu'yu izole edip güçlendirdi.",
        events: [
            "Tahta çıkar çıkmaz Attila'ya ödenen yıllık altın haracını \"Dostlarıma altınım, düşmanlarıma demirim var\" diyerek kesti; Attila yönünü Batı'ya (Galya ve İtalya) çevirdi.",
            "451 yılında Dördüncü Ekümenik Konsil olan Kadıköy (Kalkedon) Konsili'ni toplayarak Ortodoks kristolojisini tanımlattı."
        ]
    },
    "leon-1": {
        id: "leon-1",
        name: "I. Leon (Trakyalı)",
        reign: "457 — 474",
        dynasty: "Leon",
        capital: "Konstantinopolis",
        isEmperor: true,
        showInEmperorsList: true,
        title: "Patrik Tarafından Taç Giydirilen İlk İmparator",
        summary: "Alan kökenli general Aspar'ın desteğiyle tahta çıktı ancak onun tahakkümünü kırmak için İsauryalı komutan Zenon'u saraya çekti. 468'de Vandallara karşı düzenlediği büyük Kuzey Afrika seferi ağır hezimetle sonuçlandı.",
        tags: ["Patrik Tacı", "Aspar'ın Tasfiyesi", "468 Vandal Seferi"],
        parent: { id: "markianos", name: "Markianos" },
        children: [],
        bio: "Theodosius Hanedanı'nın sona ermesiyle ordu başkomutanı Alan general Aspar tarafından kukla hükümdar olması düşüncesiyle tahta çıkarıldı. İstanbul Patriği Anatolius'un elinden taç giyerek Bizans tarihinde yüzyıllar sürecek dini taç giyme geleneğini başlattı. Zamanla Aspar'ın Alman-Alan kliğinin gücünü kırmak için Anadolu'nun savaşçı İsauryalılarını saraya getirdi.",
        events: [
            "468'de Batı Roma ile ortaklaşa düzenlediği ve 1.100 gemiden oluşan büyük donanma seferi, Vandal Kralı Genserik'in ateş gemileriyle Bon Burnu'nda imha edildi ve hazineyi iflasın eşiğine getirdi.",
            "471'de Aspar ve oğullarını sarayda ortadan kaldırarak Doğu Roma'yı Batı Roma'daki gibi Cermen generallerin oyuncağı olmaktan kurtardı."
        ]
    }
};

const DYNASTY_TREES = {
    konstantin: {
        label: "KONSTANTİN HANEDANI",
        motto: "306 — 363 • KONSTANTİN HANEDANI & NOVA ROMA",
        root: {
            id: "constantius-chlorus",
            role: "Batı Augustus'u (Ata)",
            children: [
                {
                    id: "konstantinos-1",
                    role: "Kurucu İmparator",
                    children: [
                        {
                            id: "konstantios-2",
                            role: "Doğu & Tek İmparator"
                        }
                    ]
                },
                {
                    id: "julius-constantius",
                    role: "Patricius (Üvey Kardeş)",
                    children: [
                        {
                            id: "julianus",
                            role: "Son Pagan İmparator"
                        }
                    ]
                }
            ]
        }
    },
    theodosius: {
        label: "THEODOSİUS HANEDANI",
        motto: "379 — 457 • THEODOSİUS HANEDANI",
        root: {
            id: "theodosius-1",
            role: "İmparator",
            children: [
                {
                    id: "arkadios",
                    role: "Doğu İmparatoru",
                    children: [
                        {
                            id: "theodosius-2",
                            role: "İmparator (Surların Banisi)"
                        },
                        {
                            id: "pulcheria",
                            role: "Augusta & Naibe",
                            children: [
                                {
                                    id: "markianos",
                                    role: "İmparator (Evlilik Yoluyla)"
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    }
};