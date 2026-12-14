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
        bio: "I. Konstantinos'un hayatta kalan ortanca oğludur. 337'deki kanlı saray tasfiyesinin ardından kardeşleri II. Konstantinos ve Constans ile imparatorluğu paylaştı; Doğu eyaletlerini aldı. Kardeşlerinin ölümü ve gaspçı Magnentius'un 353'te yenilmesiyle imparatorluğun tek hakimi oldu. Saltanatının büyük bölümünü Antakya'da kalarak Sasani Kralı II. Şapur'un saldırılarını durdurmakla geçirdi.",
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
        bio: "Ordu tarafından seçilen ağabeyi I. Valentinianus Batı'yı alırken Valens'i Doğu Augustus'u olarak atadı. Başkentte Procopius isyanını bastırdı ve Konstantinopolis'in su sorununu çözen Valens Su Kemeri'ni tamamlattı. 376'da Hunların önünden kaçan Vizigotların Trakya'ya yerleşmesine izin verdi ancak eyalet valilerinin Gotları sömürmesi büyük bir ayaklanmayı tetikledi.",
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
            "380 Selanik Fermanı ile İznik Konsili Hristiyanlığını imparatorluğun tek resmi dini ilan etti ve pagan tapınaklarını kapattı.",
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

const EVENTS_DB = {
    "konstantin-nova-roma": {
        id: "konstantin-nova-roma",
        years: "306 — 337",
        eraKey: "erken",
        eraLabel: "Erken Dönem",
        title: "KONSTANTİN VE NOVA ROMA'NIN KURULUŞU",
        subtitle: "Tetrarşinin Sonu ve Başkentin Doğuya Taşınması",
        summary: "306 yılında Britanya'da Augustus ilan edilen I. Konstantinos, 312 Milvian Köprüsü Zaferi ile Batı'yı, 324'te Licinius'u yenerek tüm Roma dünyasını birleştirdi. 11 Mayıs 330'da Byzantion'u \"Nova Roma\" (Konstantinopolis) adıyla yeni başkent ilan ederek Doğu Roma'nın bin yıllık temelini attı.",
        bullets: [
            "313 Milano Fermanı ile Hristiyanlığa serbestlik",
            "325 Birinci İznik Konsili",
            "Solidus altın sikke reformu ile bin yıllık ekonomik istikrar"
        ],
        location: "Konstantinopolis (Nova Roma)",
        relatedPeople: [
            { id: "konstantinos-1", name: "I. Konstantinos (Büyük)" }
        ],
        context: "3. yüzyıl krizi ve Tetrarşi sistemi, eski Roma şehrinin Tuna ve Fırat sınırlarındaki askeri tehditlere uzak kaldığını göstermişti. 324'te doğudaki rakibi Licinius'u Chrysopolis'te yenen I. Konstantinos, Asya ile Avrupa'yı bağlayan, üç tarafı denizle çevrili Byzantion'u imparatorluğun yeni merkezi olarak yeniden inşa ettirdi.",
        details: [
            "Altı yıl süren büyük imar hamlesiyle şehir dört kat büyütüldü; yeni surlar, Büyük Saray, Hipodrom ve Senato binası kuruldu.",
            "11 Mayıs 330'da düzenlenen törenle şehir resmen 'Nova Roma' adıyla kutsandı ve Mısır tahıl sevkiyatı Roma yerine doğrudan yeni başkente yönlendirildi.",
            "313 Milano Fermanı ve 325 İznik Konsili ile Hristiyanlık imparatorluk siyasetinin merkezine yerleşti.",
            "Yüksek saflıktaki Solidus altın sikkesi tedavüle sokularak Akdeniz ticaretine yüzyıllar sürecek güven kazandırdı."
        ],
        consequences: "İmparatorluğun ağırlık merkezi kalıcı olarak Doğu'ya kaydı; Batı Roma 476'da yıkıldıktan sonra bile Roma devlet geleneğinin doğuda 1453'e kadar yaşamasını sağlayan temel atıldı."
    },
    "justinianus-restorasyonu": {
        id: "justinianus-restorasyonu",
        years: "527 — 565",
        eraKey: "erken",
        eraLabel: "Erken Dönem",
        title: "JUSTİNİANUS RESTORASYONU (RENOVATIO IMPERII)",
        subtitle: "Eski Roma Topraklarının Yeniden Fethi ve Altın Çağ",
        summary: "I. Justinianus ve İmparatoriçe Theodora döneminde imparatorluk; General Belisarius ve Narses komutasında Kuzey Afrika (Vandallar), İtalya (Ostrogotlar) ve Güney İspanya'yı yeniden fethetti. 532 Nika İsyanı bastırıldıktan sonra Ayasofya inşa edildi ve Roma hukuku derlendi.",
        bullets: [
            "Corpus Juris Civilis (Justinianus Kanunları)",
            "537 Ayasofya'nın açılışı",
            "541 Justinianus Vebası'nın demografik darbesi"
        ],
        location: "Konstantinopolis / Ravenna / Kartaca",
        relatedPeople: [
            { id: "theodosius-2", name: "II. Theodosius (Hukuk Öncülü)" }
        ],
        context: "5. yüzyılda Batı Roma eyaletlerinin Cermen krallıklarının eline geçmesinin ardından I. Justinianus, eski Roma İmparatorluğu'nun Akdeniz hakimiyetini yeniden kurma (Renovatio Imperii) hedefiyle tahta çıktı. Doğu sınırında Sasanilerle Ebedi Barış'ı imzalayarak ordularını Batı'ya sevk etti.",
        details: [
            "532 yılında Hipodrom'daki Maviler ve Yeşiller gruplarının birleşerek çıkardığı Nika İsyanı'nda şehir yakıldı; İmparatoriçe Theodora'nın kararlılığı ve Belisarius'un müdahalesiyle isyan kanlı biçimde bastırıldı.",
            "Belisarius 533-534'te Kuzey Afrika'daki Vandal Krallığı'nı yıktı; ardından Narses ile birlikte uzun ve yıkıcı Got Savaşları sonucunda İtalya'yı Ostrogotlardan geri aldı.",
            "Tribonianus başkanlığındaki komisyon yüzyıllık Roma hukukunu Corpus Juris Civilis altında sistemleştirdi; 537'de ise mimari harikası Ayasofya ibadete açıldı.",
            "541'de patlak veren Justinianus Vebası imparatorluk nüfusunun yaklaşık üçte birini kırarak askeri ve mali gücü ağır biçimde sarstı."
        ],
        consequences: "Akdeniz yeniden bir Roma gölü haline getirilse de uzun süren İtalya savaşları ve veba salgını hazineyi tüketti; Justinianus'un ölümünden kısa süre sonra İtalya'nın büyük kısmı Lombardların eline geçti."
    },
    "herakleios-thema": {
        id: "herakleios-thema",
        years: "610 — 717",
        eraKey: "orta",
        eraLabel: "Orta Dönem",
        title: "HERAKLEİOS VE THEMA SİSTEMİNE GEÇİŞ",
        subtitle: "Sasani Zaferi, İslam Fetihleri ve Devletin Yeniden Yapılanması",
        summary: "Herakleios, Sasani İmparatorluğu'nu 627 Ninova Savaşı'nda kesin yenilgiye uğratarak Gerçek Haç'ı Kudüs'e geri getirdi. Ancak hemen ardından başlayan İslam fetihleriyle Suriye, Mısır ve Kuzey Afrika kaybedildi. Anadolu, askeri-idari bölgeler olan \"Thema\"lara bölünerek imparatorluk hayatta tutuldu.",
        bullets: [
            "626 Avar-Sasani İstanbul kuşatmasının kırılması",
            "636 Yermük Savaşı ve Doğu eyaletlerinin kaybı",
            "Devlet dilinin Latinceden Yunancaya dönüşmesi"
        ],
        location: "Anadolu / Ninova / Kudüs",
        relatedPeople: [],
        context: "7. yüzyıl başında Sasani Kralı II. Hüsrev Suriye, Filistin ve Mısır'ı işgal ederek Kadıköy'e kadar ilerlemiş, imparatorluk çöküşün eşiğine gelmişti. Kartaca'dan donanmayla gelip tahta çıkan Herakleios, devleti topyekün bir savunma ve karşı taarruz savaşına hazırladı.",
        details: [
            "626 yazında Avarlar karadan, Sasaniler ise Boğaz'ın karşı kıyısından Konstantinopolis'i kuşattı; üstün Bizans donanması iki ordunun birleşmesini önleyerek başkenti kurtardı.",
            "Herakleios Kafkasya üzerinden İran kalbine dalarak Aralık 627'de Ninova Savaşı'nda Sasani ordusunu imha etti ve Gerçek Haç'ı Kudüs'e iade etti.",
            "İki imparatorluğun birbirini tüketmesinden yararlanan İslam orduları 636 Yermük Savaşı'yla Suriye ve Filistin'i, ardından Mısır ve Kuzey Afrika'yı fethetti.",
            "Eldeki son kale olan Anadolu'yu savunmak için sivil ve askeri yetkiler 'Strategos' adlı komutanların yönetimindeki Thema bölgelerinde birleştirildi; askerlere toprak dağıtılarak yerli savunma ordusu kuruldu."
        ],
        consequences: "Geç Antik Çağ'ın evrensel Roma İmparatorluğu sona erdi; Anadolu merkezli, Yunanca konuşan ve Ortodoks kimliği baskın Orta Çağ Bizans devleti doğdu."
    }
};

const ARMY_DB = {
    "thema-ordusu": {
        id: "thema-ordusu",
        category: "İDARİ & ASKERİ YAPI",
        era: "MS 7. — 11. Yüzyıl",
        title: "Thema Sistemi ve Eyalet Orduları",
        subtitle: "Toprağa Bağlı Yerel Savunma ve Strategos Yönetimi",
        summary: "7. yüzyıldaki İslam fetihlerinin ardından Anadolu'yu savunmak için kurulan askeri-idari eyalet sistemidir. Askerlere (Stratiotai) babadan oğula geçen topraklar (Stratiotika Ktemata) verilerek devlete yük olmadan sürekli ordu beslendi.",
        tags: ["Strategos", "Stratiotai", "Anatolikon", "Opsikion"],
        specs: [
            { label: "Komutan", value: "Strategos (Askeri & Sivil Vali)" },
            { label: "Temel Birim", value: "Tourma → Droungos → Bandon (200-400 asker)" },
            { label: "Finansman", value: "Askeri Tımar Toprakları (Stratiotika Ktemata)" }
        ],
        context: "Herakleios döneminde Sasani savaşları ve ardından gelen Arap akınları hazineyi tüketince, merkezden maaşlı devasa ordular beslemek imkansız hale geldi. İmparatorluk, Anadolu'daki kalan ordu birliklerini bölgelere yerleştirip sivil yönetimi de ordu komutanı olan Strategos'a devretti.",
        details: [
            "Her asker ailesine tahsis edilen toprak karşılığında kendi atını, zırhını ve silahını temin etmekle yükümlüydü; böylece hazineden nakit çıkışı asgariye indirildi.",
            "Anatolikon, Armeniakon, Thrakesion ve Opsikion gibi büyük themalar, Arap akıncıları Anadolu platosuna girdiğinde gerilla taktikleriyle ikmal hatlarını kesip pusuya düşürüyordu.",
            "10. yüzyılda Makedon Hanedanı döneminde büyük toprak aristokrasisinin (Dynatoi) köylü askerlerin topraklarını satın alması sistemi zayıflattı ve 11. yüzyılda paralı askerlere bağımlılığı artırdı."
        ],
        consequences: "Thema sistemi, imparatorluğun 7. ve 8. yüzyıllardaki ölümcül kuşatmalardan sağ çıkmasını ve 10. yüzyılda yeniden Doğu Akdeniz'in süper gücü olmasını sağlayan omurgaydı."
    },
    "tagmata-muhafizlari": {
        id: "tagmata-muhafizlari",
        title: "Tagmata: İmparatorluk Merkez Ordusu",
        category: "SEÇKİN BİRLİKLER",
        era: "MS 743 — 11. Yüzyıl",
        subtitle: "V. Konstantinos'un Profesyonel Taarruz Alayları",
        summary: "Eyalet valilerinin (Strategos) isyanlarını dengelemek ve seferlerde vurucu güç oluşturmak için V. Konstantinos tarafından kurulan, doğrudan imparatora bağlı profesyonel ve tam zamanlı süvari alaylarıdır.",
        tags: ["Scholai", "Exkoubitores", "Vigla", "Hikanatoi"],
        specs: [
            { label: "Komutan", value: "Domestikos ton Scholon" },
            { label: "Konum", value: "Konstantinopolis ve Trakya Garnizonları" },
            { label: "Nitelik", value: "Tam Zamanlı Profesyonel Ağır Süvari" }
        ],
        context: "741 yılında Opsikion Thema'sı komutanı Artabasdos'un isyan edip başkenti ele geçirmesi, büyük eyalet ordularının imparatorluk tahtı için doğrudan tehdit oluşturduğunu gösterdi. Tahtını geri alan V. Konstantinos, eski törensel saray muhafızlarını gerçek muharip birliklere dönüştürdü.",
        details: [
            "Dört ana alaydan oluşuyordu: Scholai (en kıdemli alay), Exkoubitores, Vigla (gece nöbeti ve karargah güvenliği) ve I. Nikephoros'un eklediği Hikanatoi.",
            "Thema askerlerinin aksine yılın on iki ayı talim yapan, doğrudan hazineden nakit maaş (roga) alan profesyonel süvarilerdi.",
            "Sefer mevsiminde Anadolu'dan geçerken yerel thema birlikleriyle birleşerek Bulgar ve Arap ordularına karşı kesin darbeyi vuran merkez çekirdeği oluştururlardı."
        ],
        consequences: "İmparatorun başkentteki otoritesini güvence altına aldı ve Bizans'ı savunma pozisyonundan çıkarıp Balkanlar ile Doğu Anadolu'da yeniden fetih seferlerine taşıdı."
    },
    "kataphraktoi": {
        id: "kataphraktoi",
        title: "Kataphraktoi ve Klibanophoroi",
        category: "AĞIR SÜVARİ DOKTRİNİ",
        era: "MS 4. — 11. Yüzyıl",
        subtitle: "Baştan Ayağa Zırhlı Şok Süvarileri",
        summary: "Hem binicinin hem de atın zincir ve pul zırhla kaplandığı, düşman piyade hatlarını kama formasyonunda yarmak için tasarlanmış Bizans ordusunun en ölümcül vurucu gücüdür.",
        tags: ["Klibanophoroi", "Kama Formasyonu", "Kontos Mızrağı"],
        specs: [
            { label: "Silahlar", value: "Kontos (4m mızrak), Spathion kılıcı, Gürz, Yay" },
            { label: "Formasyon", value: "Küt Burunlu Üçgen Kama (Embolon)" },
            { label: "Zırh", value: "Lamellar (Pul) + Zincir Örme (Klivanion)" }
        ],
        context: "Roma piyade lejyonlarının 378 Edirne Savaşı'nda Got ağır süvarileri karşısında ezilmesi ve Sasanilerin zırhlı süvarileriyle (Savaran) yaşanan savaşlar, Doğu Roma askeri doktrinini ağır zırhlı süvari merkezli hale getirdi.",
        details: [
            "10. yüzyılda II. Nikephoros Phokas tarafından geliştirilen en ağır sınıf olan Klibanophoroi, adını fırın (klibanos) gibi sıcağı tutan metal zırhlarından alıyordu.",
            "Ön sıralarda mızraklı ve gürzlü ağır zırhlılar yer alırken, kamanın iç kısmında düşman hattını yakından ok yağmuruna tutan atlı okçular konuşlanırdı.",
            "Dörtnala koşmak yerine ağır ama durdurulamaz bir tırıs hızıyla ilerleyerek düşman saflarını fiziksel kütleyle ezerlerdi."
        ],
        consequences: "Batı Avrupa'daki şövalyelerden yüzyıllar önce disiplinli, formasyon bozmayan ve komuta zincirine sıkı sıkıya bağlı ağır zırhlı süvari savaşının zirvesini temsil etti."
    },
    "rum-atesi": {
        id: "rum-atesi",
        title: "Rum Ateşi (Hygros Pyr) ve Donanma",
        category: "DENİZ GÜCÜ & TEKNOLOJİ",
        era: "MS 672 — 13. Yüzyıl",
        subtitle: "Suyla Sönmeyen Devlet Sırrı Silahı",
        summary: "Heliopolisli Kallinikos tarafından geliştirilen, suyla temas ettiğinde daha da şiddetle yanan ve bronz sifonlarla düşman gemilerine püskürtülen gizli yanıcı karışımdır.",
        tags: ["Dromon", "Sifon", "Devlet Sırrı"],
        specs: [
            { label: "Savaş Gemisi", value: "Dromon (İki Sıra Kürekli Hızlı Kadırga)" },
            { label: "Menzil", value: "Yaklaşık 15 — 20 Metre Basınçlı Püskürtme" },
            { label: "Bileşim", value: "Ham Petrol / Nafta, Reçine, Kükürt, Sönmemiş Kireç" }
        ],
        context: "7. yüzyılda Emevi donanmasının Akdeniz'de üstünlüğü ele geçirip Konstantinopolis'i denizden kuşatmaya başlaması üzerine başkentin deniz savunması hayati hale geldi. Tam bu sırada Suriye'den kaçan mimar Kallinikos, formülünü IV. Konstantinos'a sundu.",
        details: [
            "Karışım bakır kazanlarda ısıtılıyor, el pompalarıyla basınçlandırılarak Dromon gemilerinin pruvasındaki aslan veya ejderha başlı bronz sifonlardan ateşleniyordu.",
            "674-678 ve 717-718 Arap kuşatmaları ile 941 Rus (Kiev) donanma saldırısı, düşman filolarının deniz ortasında yakılmasıyla kırıldı.",
            "Formül o kadar sıkı korunuyordu ki ham maddelerin tedariki, karıştırılması ve sifon üretimi ayrı loncalara bölünmüştü; kimse tek başına bütün tarifi bilmiyordu."
        ],
        consequences: "Bizans'a yüzyıllar boyunca Doğu Akdeniz ve Karadeniz'de teknolojik deniz üstünlüğü sağladı ve Konstantinopolis'in deniz surlarının aşılmasını engelledi."
    },
    "vareg-muhafizlari": {
        id: "vareg-muhafizlari",
        title: "Vareg Muhafız Alayı",
        category: "SARAY MUHAFIZLARI",
        era: "MS 988 — 1453",
        subtitle: "İskandinav ve Anglo-Sakson Baltalı Seçkinler",
        summary: "II. Basileios'un Kiev Prensi Vladimir'den aldığı 6.000 Rus-Viking savaşçıyla kurduğu, saray entrikalarına bulaşmadıkları için yalnızca imparatora sadık kalan baltalı muhafız birliğidir.",
        tags: ["II. Basileios", "Danimarka Baltası", "Saray Muhafızı"],
        specs: [
            { label: "Ana Silah", value: "Çift Elli Ağır Savaş Baltası (Pelekys)" },
            { label: "Köken", value: "İskandinavya, Kiev Rus ve 1066 Sonrası Anglo-Saksonlar" },
            { label: "Görev", value: "İmparatorun Şahsi Koruması & Saray Hazine Nöbeti" }
        ],
        context: "987 yılında Anadolu'nun büyük toprak sahibi generalleri Bardas Phokas ve Bardas Skleros isyan ettiğinde, II. Basileios kendi yerli ordusuna güvenemeyeceğini anladı. Kız kardeşi Anna'yı Hristiyanlığı kabul etmesi şartıyla Kiev Prensi Vladimir ile evlendirerek karşılığında 6.000 Vareg savaşçısı aldı.",
        details: [
            "989 Abydos Savaşı'nda Varegler isyancı Bardas Phokas'ın ordusunu baltalarıyla parçalayarak II. Basileios'un tahtını kurtardı.",
            "Bizans siyasetinde yerel aile bağları olmadığı için darbe girişimlerine katılmadılar; bu yüzden sarayın anahtarları ve imparatorun yatak odası kapısı onlara emanet edildi.",
            "1066 Hastings Savaşı'nda Normanlara yenilen Anglo-Sakson soylularının da Konstantinopolis'e göç etmesiyle alay zamanla İngiliz ağırlıklı bir yapıya büründü."
        ],
        consequences: "1204 Dördüncü Haçlı Seferi sırasında bile şehir düşerken surlarda sonuna kadar direnen tek düzenli birlik Vareg Muhafızları oldu."
    },
    "strategikon-taktika": {
        id: "strategikon-taktika",
        title: "Askeri Bilim: Strategikon ve Taktika",
        category: "ASKERİ TEORİ & İSTİHBARAT",
        era: "MS 6. — 10. Yüzyıl",
        subtitle: "Savaşı Kaba Kuvvetle Değil Akıl ve İstihbaratla Kazanmak",
        summary: "Bizanslılar savaşı en son çare olarak görürdü. İmparator Maurikios'un Strategikon'u ve VI. Leon'un Taktika'sı; düşman psikolojisi, casusluk, sahte geri çekilme ve lojistik üzerine yazılmış başyapıtlardır.",
        tags: ["Maurikios", "VI. Leon", "Askeri İstihbarat"],
        specs: [
            { label: "Temel Eserler", value: "Strategikon (600) & Taktika (905)" },
            { label: "Doktrin", value: "Dolaylı Yaklaşım, Pusu, Diplomasi ve Rüşvet" },
            { label: "Sağlık Birimi", value: "Skrıbones (Savaş Alanı Sıhhiye Süvarileri)" }
        ],
        context: "Nüfusu ve hazinesi sınırlı olan Doğu Roma, aynı anda kuzeyde Avar-Slav-Bulgar, doğuda Sasani-Arap ve batıda Lombard-Norman cepheleriyle savaşmak zorundaydı. Tek bir ordunun kaybedilmesi devletin sonu olabileceği için Bizans komutanları meydan savaşından kaçınan bilimsel bir doktrin geliştirdi.",
        details: [
            "Strategikon, her düşman milletin (Franklar, Avarlar, Türkler, Slavlar) zayıf ve güçlü yönlerini tek tek analiz edip ona göre özel karşı taktikler sunar.",
            "Savaş meydanında yaralı askerleri geriye taşıyan özel sıhhiye birlikleri (Skribones) ve her kurtarılan yaralı için nakit ödül sistemi mevcuttu.",
            "Mümkünse düşman kabilelerine altın ödeyip birbirine kırdırmak, kan dökerek zafer kazanmaktan daha üstün bir devlet başarısı sayılırdı."
        ],
        consequences: "Bizans askeri literatürü, Orta Çağ Avrupa'sındaki şövalye romantizminin aksine modern istihbarat, psikolojik harp ve lojistik biliminin doğrudan öncüsü oldu."
    }
};

const CULTURE_DB = {
    "corpus-juris-civilis": {
        id: "corpus-juris-civilis",
        category: "HUKUK & DEVLET AKLI",
        era: "MS 529 — 534",
        title: "Corpus Juris Civilis (Justinianus Kanunları)",
        subtitle: "Modern Kıta Avrupası Hukukunun Temeli",
        summary: "I. Justinianus'un emriyle hukukçu Tribonianus başkanlığındaki komisyonun yüzyıllık Roma hukuk birikimini çelişkilerden arındırıp sistemleştirdiği dört bölümlük anıtsal hukuk külliyatıdır.",
        tags: ["Tribonianus", "Digesta", "Roma Hukuku"],
        specs: [
            { label: "Bölümler", value: "Codex, Digesta (Pandectae), Institutiones, Novellae" },
            { label: "Baş Hukukçu", value: "Quaestor Tribonianus" },
            { label: "Etki Alanı", value: "Modern Medeni Hukuk Sistemleri" }
        ],
        context: "6. yüzyıla gelindiğinde Roma hukuku, yüzlerce yıl boyunca imparatorların çıkardığı birbiriyle çelişen fermanlar ve hukukçu yorumları yüzünden içinden çıkılmaz bir yığına dönüşmüştü. Justinianus, mahkemelerdeki kaosu bitirmek için tüm hukuk mirasını tek çatı altında toplattı.",
        details: [
            "Codex Justinianus (529): Hadrianus'tan Justinianus'a kadar geçerli tüm imparatorluk yasalarını tek kitapta birleştirdi.",
            "Digesta / Pandectae (533): Klasik dönem Roma hukukçularının (Ulpianus, Papinianus vb.) 2.000'den fazla eserini tarayıp özünü 50 kitapta topladı.",
            "Institutiones: Hukuk fakültesi öğrencileri için temel ders kitabı olarak hazırlandı; Novellae ise 534 sonrası Yunanca çıkarılan yeni yasaları içerdi."
        ],
        consequences: "11. yüzyılda Bologna Üniversitesi'nde yeniden keşfedilmesiyle tüm Avrupa'da modern medeni hukukun ve hukuk devleti kavramının doğmasını sağladı."
    },
    "ayasofya-mimarisi": {
        id: "ayasofya-mimarisi",
        category: "MİMARİ & MÜHENDİSLİK",
        era: "MS 532 — 537",
        title: "Ayasofya ve Pandantif Kubbe Devrimi",
        subtitle: "Mimarlık Tarihini Değiştiren Göksel Kubbe",
        summary: "Nika İsyanı'nda yanan eski kilisenin yerine Trallesli Anthemius ve Miletli İsidoros tarafından sadece beş yılda inşa edilen, kare plan üzerine devasa dairesel kubbe oturtan mühendislik harikasıdır.",
        tags: ["Anthemius", "İsidoros", "Pandantif"],
        specs: [
            { label: "Mimarlar", value: "Trallesli Anthemius & Miletli İsidoros" },
            { label: "Kubbe Çapı & Yükseklik", value: "~31 Metre Çap • 55,6 Metre Yükseklik" },
            { label: "İnşa Süresi", value: "5 Yıl 10 Ay (532 — 537)" }
        ],
        context: "532 Nika İsyanı Konstantinopolis'in merkezini küle çevirdiğinde I. Justinianus, o güne kadar dünyada eşi görülmemiş bir mabed inşa etmeye karar verdi. Mimarlık eğitimi almış iki teorik matematikçi ve fizikçiyi (Anthemius ve İsidoros) görevlendirdi.",
        details: [
            "Kare bir mekanın üzerine devasa dairesel bir kubbe oturtma sorunu, ağırlığı dört ana fil ayağına dağıtan 'pandantif' (küresel üçgen) tekniğiyle çözüldü.",
            "Kubbenin ağırlığını hafifletmek için Rodos adasından getirilen özel gözenekli, hafif tuğlalar kullanıldı.",
            "Altındaki 40 pencereden süzülen gün ışığı, kubbenin taş duvarlara değil de sanki altın bir zincirle gökyüzünden asılı duruyormuş gibi görünmesini sağladı."
        ],
        consequences: "Yaklaşık bin yıl boyunca dünyanın en büyük katedrali olarak kaldı ve hem Bizans kilise mimarisine hem de Mimar Sinan dönemi Osmanlı cami mimarisine doğrudan ilham verdi."
    },
    "bizans-diplomasisi": {
        id: "bizans-diplomasisi",
        category: "DİPLOMASİ & BÜROKRASİ",
        era: "MS 4. — 15. Yüzyıl",
        title: "Barbarlar Bürosu ve Saray Protokolü",
        subtitle: "Silahsız Fetih Sanatı ve Altın Büyüsü",
        summary: "Bizans, komşu kralları ve elçileri savaşmadan etki altına almak için dünyanın ilk organize dışişleri ve istihbarat dairesini (Barbarlar Bürosu) ve görkemli saray protokolünü kurdu.",
        tags: ["De Administrando Imperio", "Magnaura", "Soft Power"],
        specs: [
            { label: "Kurum", value: "Barbarlar Bürosu (Logothetes tou Dromou)" },
            { label: "El Kitabı", value: "De Administrando Imperio (VII. Konstantinos)" },
            { label: "Araçlar", value: "Kraliyet Evlilikleri, Unvanlar, İpek ve Mekanik Taht" }
        ],
        context: "İmparatorluk çevresindeki Slav, Rus, Macar, Peçenek ve Frank hükümdarlarını sürekli ordularla bastıramayacağını bilen Konstantinopolis, onları imparatorluk hiyerarşisinin ve Ortodoks kültür dairesinin parçası haline getirmeyi hedefledi.",
        details: [
            "Konstantinopolis'e gelen yabancı elçiler önce şehrin surları ve altın yaldızlı kiliseleri gezdirilerek psikolojik olarak büyülenir, ancak askeri sırlara yaklaşmalarına asla izin verilmezdi.",
            "Magnaura Sarayı'ndaki kabul salonunda hidrolik sistemle göğe yükselen Süleyman Tahtı, kükreyen mekanik altın aslanlar ve öten mekanik kuşlar elçilerde imparatorun doğaüstü bir güce sahip olduğu izlenimi yaratırdı.",
            "Yabancı prenslere verilen 'Patricius' veya 'Kouropalates' gibi saray unvanları ve mor ipek kaftanlar, kabile liderlerini savaşmadan Konstantinopolis'e bağımlı kılardı."
        ],
        consequences: "Bulgarların ve Kiev Ruslarının Ortodoksluğu kabul etmesiyle Bizans kültürü askeri sınırlarının çok ötesine, Doğu Avrupa'nın tamamına yayıldı."
    },
    "makedon-ronesansi": {
        id: "makedon-ronesansi",
        category: "BİLİM & EDEBİYAT",
        era: "MS 867 — 1056",
        title: "Makedon Rönesansı ve Ansiklopedicilik",
        subtitle: "Antik Yunan Mirasının Korunması ve Aktarımı",
        summary: "İkonoklazm krizinin ardından VII. Konstantinos Porphyrogennetos ve Patrik Photios öncülüğünde Antik Yunan felsefesi, tarihi ve bilim metinlerinin sistemli olarak kopyalanıp derlendiği kültür patlamasıdır.",
        tags: ["VII. Konstantinos", "Photios", "Magnaura Okulu"],
        specs: [
            { label: "Öncüler", value: "Patrik Photios, VII. Konstantinos, Mihail Psellos" },
            { label: "Eserler", value: "Bibliotheca, Suda Ansiklopedisi, De Ceremoniis" },
            { label: "Yazı Devrimi", value: "Minüskül (Küçük Harf) El Yazması Geçişi" }
        ],
        context: "7. ve 8. yüzyıllardaki hayatta kalma savaşları sırasında manastır ve kütüphanelerde unutulmaya yüz tutan Antik Yunan klasikleri, 9. yüzyıl ortalarından itibaren devlet destekli bir kültür seferberliğiyle yeniden gün yüzüne çıkarıldı.",
        details: [
            "Papirüs yerine parşömen üzerinde daha hızlı ve az yer kaplayan 'minüskül' (küçük harf) yazı stiline geçilmesi, antik metinlerin topluca kopyalanmasını mümkün kıldı.",
            "Patrik Photios, 280 antik eserin özetini içeren dev Bibliotheca külliyatını kaleme aldı; 10. yüzyılda ise 30.000 maddelik dev Suda Ansiklopedisi derlendi.",
            "11. yüzyılda Mihail Psellos, Platon ve Aristoteles felsefesini Konstantinopolis Üniversitesi'nde yeniden canlandırdı."
        ],
        consequences: "Bugün elimizde bulunan Platon, Aristoteles, Thukydides ve Sofokles eserlerinin neredeyse tamamı Bizanslı katiplerin bu dönemde kopyaladığı el yazmaları sayesinde günümüze ulaşmıştır."
    },
    "ikonoklazm-ve-sanat": {
        id: "ikonoklazm-ve-sanat",
        category: "DİN & GÖRSEL SANATLAR",
        era: "MS 726 — 843",
        title: "İkonoklazm Krizi ve Mozaik Sanatı",
        subtitle: "Tasvir Kırıcılıktan Ortodoksluğun Zaferine",
        summary: "III. Leon'un dini tasvirleri yasaklamasıyla başlayan ve bir yüzyıldan fazla süren teolojik-siyasi iç savaşın ardından ikonaların zaferiyle sonuçlanan ve Bizans mozaik estetiğini şekillendiren süreçtir.",
        tags: ["III. Leon", "İrene", "843 Ortodoksluk Bayramı"],
        specs: [
            { label: "Dönemler", value: "1. İkonoklazm (726-787) & 2. İkonoklazm (814-843)" },
            { label: "Teolojik Savunucu", value: "Şamlı İoannis (Yuhanna)" },
            { label: "Estetik", value: "Altın Zeminli Aşkın Mozaik & Fresk" }
        ],
        context: "8. yüzyıl başında Arap ordularının Konstantinopolis kapılarına dayanması ve 726'daki büyük volkanik deprem, İmparator III. Leon'u Tanrı'nın ikonalara tapınılmasına öfkelendiği düşüncesine itti. İkonoklast (tasvir kırıcı) politika başlatıldı.",
        details: [
            "Kilise duvarlarındaki figüratif mozaikler kazınarak yerlerine sade haç motifleri yerleştirildi; ikona savunucusu keşişler (İkonodüller) ağır baskı gördü.",
            "787 İkinci İznik Konsili ile İmparatoriçe İrene ikonaları serbest bıraksa da 814'te yasak yeniden geri döndü; kesin zafer 843'te İmparatoriçe Theodora döneminde ilan edildi.",
            "Bu tartışmalar sonucunda Bizans sanatı, gerçekçi üç boyutlu perspektif yerine altın arka plan üzerinde ilahi olanı simgeleyen stilize, ruhani bir estetik dili benimsedi."
        ],
        consequences: "Doğu Ortodoks Kilisesi'nin litürjik ve sanatsal kimliği kesinleşirken, Roma Papası ile Konstantinopolis arasındaki kültürel ve siyasi kopuş derinleşti."
    },
    "palaiologos-ronesansi": {
        id: "palaiologos-ronesansi",
        category: "SON PARLAYIŞ & MİRAS",
        era: "MS 1261 — 1453",
        title: "Palaiologos Rönesansı ve Batı'ya Aktarım",
        subtitle: "Siyasi Çöküş Ortasında Entelektüel Zirve",
        summary: "1261'de şehrin Latinlerden geri alınmasından 1453'e kadar imparatorluk toprakları küçülürken; Kariye (Chora) mozaikleri, astronomi çalışmaları ve İtalya'ya göçen Bizans bilginleriyle Batı Rönesansı'nı ateşleyen son altın çağdır.",
        tags: ["Kariye Mozaikleri", "Theodoros Metokhites", "Gemistos Plethon"],
        specs: [
            { label: "Başyapıt", value: "Kariye (Chora) Manastırı Mozaik ve Freskleri" },
            { label: "Bilginler", value: "Metokhites, Plethon, Bessarion, Manuel Chrysoloras" },
            { label: "Tarihsel Rol", value: "İtalyan Rönesansı'nın Tetikleyicisi" }
        ],
        context: "1204 Dördüncü Haçlı Seferi'nin yarattığı yıkımın ardından 1261'de Konstantinopolis'i geri alan Palaiologos Hanedanı, ekonomik ve askeri açıdan zayıflamış bir devlet devraldı. Ancak siyasi güç eridikçe entelektüel ve sanatsal üretim şaşırtıcı bir canlılığa ulaştı.",
        details: [
            "Devlet adamı ve astronom Theodoros Metokhites'in yenilettiği Kariye (Chora) Kilisesi, Bizans sanatında o güne kadar görülmemiş dinamizm ve duygusal derinliğe sahip mozaiklerle bezendi.",
            "Manuel Chrysoloras Floransa'da Yunanca kürsüsü kurdu; Gemistos Plethon ve Kardinal Bessarion gibi bilginler yüzlerce antik el yazmasını İtalya'ya taşıdı.",
            "1453'te şehrin düşüşüyle Batı'ya sığınan Bizanslı alimler, Avrupa'da hümanizm ve Rönesans hareketinin doğrudan hızlandırıcısı oldular."
        ],
        consequences: "Bizans siyasi olarak tarih sahnesinden çekilirken, bin yıl boyunca koruduğu Antik Yunan ve Roma mirasını Batı Avrupa'ya devrederek modern çağın kapısını araladı."
    }
};

const BATTLES_DB = {
    "dara-530": {
        id: "dara-530",
        year: "MS 530",
        category: "MEYDAN MUHAREBESİ",
        era: "Justinianus Dönemi",
        title: "Dara Savaşı",
        subtitle: "Belisarius'un Hendek Taktikleriyle Sasani Zaferi",
        summary: "General Belisarius, sayıca kendisinden iki kat üstün Sasani ordusunu kale surları önüne kazdırdığı zikzak hendeklerle tuzağa düşürerek yüzyıllar sonra Sasanilere karşı ilk büyük meydan zaferini kazandı.",
        tags: ["Belisarius", "Sasaniler", "Savunma Hendeği"],
        specs: [
            { label: "Komutanlar", value: "Belisarius & Hermogenes vs. Perozes" },
            { label: "Konum", value: "Dara Kalesi (Mardin / Nusaybin Yakını)" },
            { label: "Sonuç", value: "Kesin Doğu Roma Zaferi" }
        ],
        context: "527'de başlayan İberya Savaşı sırasında Sasani Kralı I. Kubad, sınır kalesi Dara'yı ele geçirmek için 40.000-50.000 kişilik büyük bir ordu gönderdi. Yaklaşık 25.000 askeri bulunan genç general Belisarius, açık alanda Sasani süvarileriyle çarpışmak yerine araziyi kendi lehine şekillendirdi.",
        details: [
            "Belisarius, Dara surlarının önüne merkezde geri çekilmiş, kanatlarda ise ileri uzanan derin hendekler kazdırdı ve süvari geçişleri için dar köprüler bıraktı.",
            "Sasani sol kanadı Roma hattını yardığında, gizlenen Herul ve Hun müttefik süvarileri yandan saldırarak Sasani birliğini imha etti.",
            "Sasanilerin seçkin Ölümsüzler (Zhayedan) birliği merkezdeki Roma kanadını zorlasa da Belisarius'un yedek süvarileri ikiye bölünen düşmanı kuşatarak bozguna uğrattı."
        ],
        consequences: "Roma ordusunun Doğu cephesindeki özgüveni yeniden tesis edildi ve 532 yılında imzalanan 'Ebedi Barış' antlaşmasının yolu açılarak Belisarius'un Batı seferlerine serbest kalması sağlandı."
    },
    "ninova-627": {
        id: "ninova-627",
        year: "MS 627",
        category: "İMPARATORLUK SEFERİ",
        era: "Herakleios Dönemi",
        title: "Ninova Savaşı",
        subtitle: "Sasani İmparatorluğu'nun Belini Kıran Karşı Taarruz",
        summary: "626'da İstanbul kuşatmasını kıran İmparator Herakleios, kış ortasında İran kalbine inerek antik Ninova harabeleri önünde Sasani ordusunu imha etti ve Gerçek Haç'ı kurtardı.",
        tags: ["Herakleios", "II. Hüsrev", "Kış Seferi"],
        specs: [
            { label: "Komutanlar", value: "İmparator Herakleios vs. Rhahzadh" },
            { label: "Konum", value: "Ninova (Musul Yakını, Mezopotamya)" },
            { label: "Sonuç", value: "Sasani Ordusunun İmhası & Barış" }
        ],
        context: "Sasaniler Suriye, Filistin ve Mısır'ı işgal etmiş, 626'da Avarlarla birleşip Konstantinopolis'i kuşatmıştı. Başkenti kurtaran Herakleios, Hazar Türkleriyle ittifak kurarak Kafkasya üzerinden doğrudan Sasani başkenti Ktesiphon'a yöneldi.",
        details: [
            "12 Aralık 627'de yoğun sis altında başlayan muharebede Bizans ordusu sahte geri çekilme taktiğiyle Sasani birliklerini düz arazide açık hedef haline getirdi.",
            "Sasani komutanı Rhahzadh savaş meydanında öldürüldü; Bizans ağır süvarileri sisin dağılmasıyla düşman saflarını yardı.",
            "Yenilginin ardından Sasani Kralı II. Hüsrev kendi oğlu tarafından devrildi ve İran tüm işgal topraklarından çekilmek zorunda kaldı."
        ],
        consequences: "Yirmi altı yıl süren yıkıcı Bizans-Sasani savaşı Doğu Roma'nın mutlak zaferiyle sona erdi ancak iki imparatorluğun tükenmesi Arap fetihlerine zemin hazırladı."
    },
    "kleidion-1014": {
        id: "kleidion-1014",
        year: "MS 1014",
        category: "KUŞATMA & İMHA",
        era: "Makedon Hanedanı",
        title: "Kleidion (Belasitsa) Savaşı",
        subtitle: "II. Basileios'un Birinci Bulgar İmparatorluğu'na Son Darbesi",
        summary: "Bulgar Çarı Samuil'in dağ geçidine kurduğu ahşap tahkimatları arkadan çeviren II. Basileios, 15.000 Bulgar esiri kör ederek Çar Samuil'e gönderdi ve Balkanlar'ı yeniden fethetti.",
        tags: ["II. Basileios", "Bulgaroktonos", "Balkan Fethi"],
        specs: [
            { label: "Komutanlar", value: "II. Basileios & Nikephoros Xiphias vs. Çar Samuil" },
            { label: "Konum", value: "Kleidion Geçidi (Struma Vadisi)" },
            { label: "Sonuç", value: "Bulgar Direnişinin Çöküşü" }
        ],
        context: "İmparator II. Basileios, yarım yüzyıldır Balkanlar'da Bizans hakimiyetini tehdit eden Çar Samuil liderliğindeki Bulgar devletini tamamen ortadan kaldırmak için her yıl düzenli yıpratma seferleri yürütüyordu.",
        details: [
            "Çar Samuil, Struma Nehri üzerindeki dar Kleidion geçidini yüksek ahşap duvarlarla kapatarak Bizans ordusunun ilerleyişini durdurdu.",
            "Filibe valisi Nikephoros Xiphias, birlikleriyle sarp Belasitsa dağını aşarak 29 Temmuz 1014'te Bulgar ordusunun arkasına sarktı.",
            "İki ateş arasında kalan Bulgar ordusu imha edildi; II. Basileios esirleri yüzer kişilik gruplara ayırıp 99'unun iki gözünü, her yüzüncü askerin ise tek gözünü kör ettirerek Samuil'e yolladı."
        ],
        consequences: "Esir kafilesini gören Çar Samuil kalp krizi geçirerek öldü; 1018'de Bulgaristan tamamen ilhak edilerek Tuna sınırı 400 yıl sonra yeniden kuruldu."
    },
    "malazgirt-1071": {
        id: "malazgirt-1071",
        year: "MS 1071",
        category: "STRATEJİK KIRILMA",
        era: "Dukas Hanedanı",
        title: "Malazgirt Meydan Muharebesi",
        subtitle: "İhanet, Hilal Taktiği ve Anadolu'nun Kaybı",
        summary: "İmparator IV. Romanos Diogenes'in devasa ordusu, Sultan Alparslan'ın sahte geri çekilme taktiği ve Bizans artçı komutanı Andronikos Dukas'ın ihaneti sonucu dağıldı; imparator esir düştü.",
        tags: ["IV. Romanos", "Alparslan", "Andronikos Dukas"],
        specs: [
            { label: "Komutanlar", value: "IV. Romanos Diogenes vs. Sultan Alparslan" },
            { label: "Konum", value: "Malazgirt Ovası (Muş)" },
            { label: "Sonuç", value: "İmparatorun Esareti & İç Savaş" }
        ],
        context: "11. yüzyılda başkent bürokrasisi (Dukas ailesi) eyalet ordularını kasten zayıflatmış ve Türkmen akınları Anadolu içlerine kadar ulaşmıştı. Asker kökenli IV. Romanos tahta çıkınca tüm imkanları seferber edip doğuya yürüdü.",
        details: [
            "Romanos ordusunu ikiye böldü; ordunun yarısı Ahlat kuşatmasına gönderildiği için muharebeye eksik kuvvetle girdi.",
            "26 Ağustos 1071'de Selçuklu atlı okçularını gün boyu takip eden yorgun Bizans ordusu akşamüstü karargaha çekilmek için geri dönerken koordinasyon bozuldu.",
            "Artçı birliklere komuta eden siyasi rakibi Andronikos Dukas, imparatorun öldüğü yalanını yayarak savaş alanını terk edince merkez birlikleri kuşatıldı ve Romanos yaralı olarak esir alındı."
        ],
        consequences: "Savaş kayıplarından ziyade ardından patlak veren kanlı Bizans iç savaşları Anadolu'yu savunmasız bıraktı ve yarımada kalıcı olarak Türk yurdu haline geldi."
    }
};