const klasor = [
  {
    no: "10",
    ad: "Mevzuat İşleri",
  },
  {
    no: "20",
    ad: "Olurlar",
  },
  {
    no: "30",
    ad: "Anlaşma Ve Protokol İşleri",
  },
  {
    no: "40",
    ad: "Faaliyet Raporları",
  },
  {
    no: "41",
    ad: "Brifing Ve Bilgi Notları",
  },
  {
    no: "42",
    ad: "İstatistikler",
  },
  {
    no: "43",
    ad: "Çalışma Planı Ve Programları",
  },
  {
    no: "44",
    ad: "Anketler",
  },
  {
    no: "45",
    ad: "Görüşler",
  },
  {
    no: "50",
    ad: "Kurul İşleri",
  },
  {
    no: "51",
    ad: "Toplantı Ve Etkinlik İşleri",
  },
  {
    no: "60",
    ad: "Kalite Yönetimi İşleri",
  },
  {
    no: "100",
    ad: "Belediye Ve Özel İdare İşleri (Genel)",
  },
  {
    no: "101",
    ad: "Doğum",
  },
  {
    no: "102",
    ad: "Evlenme",
  },
  {
    no: "103",
    ad: "Boşanma",
  },
  {
    no: "104",
    ad: "Kayıt Düzeltme",
  },
  {
    no: "105",
    ad: "Meclis İşleri",
  },
  {
    no: "106",
    ad: "Diğer Olaylar",
  },
  {
    no: "107",
    ad: "Sosyal Güvenlik İle İlgili İşlemler",
  },
  {
    no: "108",
    ad: "Veli / Vasi Bildirimi / İptali",
  },
  {
    no: "110",
    ad: "Encümen İşleri",
  },
  {
    no: "111",
    ad: "Nüfus Ve Uluslararası Aile Cüzdanları",
  },
  {
    no: "112",
    ad: "Nüfus Kütükleri",
  },
  {
    no: "113",
    ad: "Nüfus Kayıt Örneği",
  },
  {
    no: "114",
    ad: "İdari Para Cezaları",
  },
  {
    no: "115",
    ad: "İmar Ve Şehircilik İşleri",
  },
  {
    no: "116",
    ad: "Askerlik İşlemleri",
  },
  {
    no: "117",
    ad: "Türkiye Cumhuriyeti Kimlik Numarası",
  },
  {
    no: "118",
    ad: "Kişi Güncelleme",
  },
  {
    no: "119",
    ad: "Bilgisayar Dökümleri",
  },
  {
    no: "120",
    ad: "İstatistikler",
  },
  {
    no: "121",
    ad: "Adres İle İlgili İşlemler",
  },
  {
    no: "122",
    ad: "Devir Ve Teslim İşlemleri",
  },
  {
    no: "123",
    ad: "Vatandaşlık Olayları İle İlgili İşlemler",
  },
  {
    no: "124",
    ad: "Türk Vatandaşlığının Doğumla Kazanılması",
  },
  {
    no: "125",
    ad: "Evlendirme İşlemleri",
  },
  {
    no: "126",
    ad: "Genel Olarak Türk Vatandaşlığının Kazanılması",
  },
  {
    no: "127",
    ad: "İstisnai Olarak Türk Vatandaşlğının Kazanılması",
  },
  {
    no: "128",
    ad: "Göçmen Olarak Türk Vatandaşlığının Kazanılması",
  },
  {
    no: "129",
    ad: "Yeniden Türk Vatandaşlığının Kazanılması",
  },
  {
    no: "130",
    ad: "Sağlık İşleri",
  },
  {
    no: "131",
    ad: "Çok Vatandaşlık",
  },
  {
    no: "132",
    ad: "Türk Vatandaşlığından Çıkma İzni",
  },
  {
    no: "133",
    ad: "5203 Sayılı Kanun Uyarınca Verilen Kimlik Kartları",
  },
  {
    no: "134",
    ad: "Türk Vatandaşlığının Kaybettirilmesi",
  },
  {
    no: "135",
    ad: "Cenaze Hizmetleri",
  },
  {
    no: "140",
    ad: "Hayvan Sağlığı Ve Veterinerlik İşleri",
  },
  {
    no: "145",
    ad: "Tarımsal Hizmetler Ve Kırsal Kalkınma İle İlgili İşler",
  },
  {
    no: "149",
    ad: "Nufus Ve Vatandaşlık Hizmetleri İle İlgili Diğer İşlemler",
  },
  {
    no: "150",
    ad: "Park Bahçe Ve Yeşil Alanlar İle İlgli İşler",
  },
  {
    no: "151",
    ad: "İl, İlçe Ve Köylerin Kurulması, Ad Değişimi İle İlgili İşlemleri",
  },
  {
    no: "152",
    ad: "Talepler",
  },
  {
    no: "153",
    ad: "Sınırlar İle İlgili İşlemler",
  },
  {
    no: "154",
    ad: "Kanunların Uygulanması Ve Düzenlenmesi İle İlgili İşlemler",
  },
  {
    no: "155",
    ad: "Çevre Koruma Ve Kontrol İşleri",
  },
  {
    no: "156",
    ad: "Seçimler Hakkında İşlemler",
  },
  {
    no: "157",
    ad: "Göçebe, Aşiret, Çingene Ve Kangütme İşlemleri",
  },
  {
    no: "158",
    ad: "Unıcef'le İlgili Olarak Yapılan Çalışmalar",
  },
  {
    no: "159",
    ad: "Planlar İle İlgili Çalışmalar",
  },
  {
    no: "160",
    ad: "Yapım Ve Bakım Onarım İşleri",
  },
  {
    no: "161",
    ad: "Anlaşmazlıklar İle İlgili İşlemler",
  },
  {
    no: "162",
    ad: "İdari Bağlılık Değişikliği",
  },
  {
    no: "163",
    ad: "Tescil İşlemleri",
  },
  {
    no: "164",
    ad: "Azınlık Sorunları İle İlgili İşlemler",
  },
  {
    no: "165",
    ad: "Zabıta İş Ve İşlemleri",
  },
  {
    no: "166",
    ad: "Çevre, Tarih Ve Turizm İle İlgili İşlemler",
  },
  {
    no: "167",
    ad: "Mülki Ve İdari Birimlerle İlgili İşlemler",
  },
  {
    no: "170",
    ad: "İşyeri Açma Ve Çalışma Ruhsatı İşlemleri",
  },
  {
    no: "175",
    ad: "Ölçü Ve Ölçü Aletleri İle İlgili İşler",
  },
  {
    no: "180",
    ad: "İtfaiye İşleri",
  },
  {
    no: "190",
    ad: "Gelir (Tarh, Tahakkuk Ve Tahsilat) İşleri",
  },
  {
    no: "195",
    ad: "Ekonomik Hizmet İşleri",
  },
  {
    no: "210",
    ad: "Ulaşım İşleri",
  },
  {
    no: "220",
    ad: "Su Ve Kanalizasyon İşleri",
  },
  {
    no: "225",
    ad: "Doğalgaz İşleri",
  },
  {
    no: "249",
    ad: "İller İdaresi İle İlgili Diğer İşler",
  },
  {
    no: "250",
    ad: "Mahalli İdareler İşler",
  },
  {
    no: "251",
    ad: "Mahalli İdarelerin İş Ve İşlemlerine İlişkin Onaylar",
  },
  {
    no: "252",
    ad: "İhbar, Şikayet Ve Suç Duyuruları",
  },
  {
    no: "253",
    ad: "Mahalli İdarelere Mevzuatının Uygulanmasına İlişkin Görüş Talepleri",
  },
  {
    no: "254",
    ad: "İl Özel İdaresi Bütçe İş Ve İşlemleri",
  },
  {
    no: "255",
    ad: "Belediye Bütçe İş Ve İşlemleri",
  },
  {
    no: "256",
    ad: "Bütçe Yardımları İş Ve İşlemleri",
  },
  {
    no: "257",
    ad: "Raporlar Ve Layihalara İlişkin İş Ve İşlemleri",
  },
  {
    no: "258",
    ad: "Kardeş Şehirler",
  },
  {
    no: "259",
    ad: "Konsoloslukların İmza Ve Mühür Örnekleri",
  },
  {
    no: "260",
    ad: "Yerel Gündem 21",
  },
  {
    no: "261",
    ad: "Belediye Başkanları İş Ve İşlemleri",
  },
  {
    no: "262",
    ad: "Belediye Ve İlözel İdaresi Kadro İş Ve İşlemleri",
  },
  {
    no: "263",
    ad: "Mahalli İdareler Ve Bakanlığımız Alayhine Açılan Davalarla İlgili Savunmalar",
  },
  {
    no: "264",
    ad: "Teşkilat Ve Hizmetler İş Ve İşlemleri",
  },
  {
    no: "300",
    ad: "Belediye Ve Özel İdare İşleri",
  },
  {
    no: "301",
    ad: "Yazı Ve Karar İşleri",
  },
  {
    no: "302",
    ad: "Encümen Çalışmaları",
  },
  {
    no: "303",
    ad: "Evlendirme İşleri",
  },
  {
    no: "306",
    ad: "Trafik İşleri",
  },
  {
    no: "307",
    ad: "Küşat Ruhsat İşleri",
  },
  {
    no: "308",
    ad: "Ölçü Ve Ayar İşleri",
  },
  {
    no: "309",
    ad: "İtfaiye İş Ve İşlemleri",
  },
  {
    no: "310",
    ad: "Bayındırlık-İmar İş Ve İşlemleri",
  },
  {
    no: "315",
    ad: "Ulaştırma İşleri",
  },
  {
    no: "316",
    ad: "Afet Ve Acil Yardım İşleri",
  },
  {
    no: "317",
    ad: "İskan İşleri",
  },
  {
    no: "318",
    ad: "Eğitim Ve Kültür İşleri",
  },
  {
    no: "319",
    ad: "Tarım Hizmetleri",
  },
  {
    no: "320",
    ad: "Hesap İşleri",
  },
  {
    no: "321",
    ad: "Ekonomik Hizmet İşleri",
  },
  {
    no: "349",
    ad: "Mahalli İdareler İşleri İle İlgili Diğer İşler",
  },
  {
    no: "350",
    ad: "Sivil Savunma Hizmetleri İşleri",
  },
  {
    no: "351",
    ad: "Milli Alarm Sistemi İle İlgili İşler",
  },
  {
    no: "352",
    ad: "Tatbikatlar",
  },
  {
    no: "353",
    ad: "Yangın",
  },
  {
    no: "354",
    ad: "Eğitim",
  },
  {
    no: "355",
    ad: "Haber Alma Ve Yayma, İkaz Ve Alarm Hizmetleri",
  },
  {
    no: "356",
    ad: "Nbc Savunma",
  },
  {
    no: "357",
    ad: "Sivil Savunma Sevk Ve Harekatı",
  },
  {
    no: "358",
    ad: "Sivil Savunma Yükümlülükleri",
  },
  {
    no: "359",
    ad: "Sivil Savunma Gönüllüleri",
  },
  {
    no: "360",
    ad: "Sivil Savunma Planlama İşleri",
  },
  {
    no: "449",
    ad: "Sivil Savunma Hizmetleri İle İlgili Diğer İşler",
  },
  {
    no: "450",
    ad: "Kihbi İşleri",
  },
  {
    no: "469",
    ad: "Kihbi Tarafından Yapılacak Diğer İşler",
  },
  {
    no: "470",
    ad: "Dernek İşleri",
  },
  {
    no: "471",
    ad: "İzne Tabi İşlemler",
  },
  {
    no: "472",
    ad: "Vakıflar",
  },
  {
    no: "473",
    ad: "Yabancı Dernek/Erin Ülkemizdeki Etkinlikleri",
  },
  {
    no: "474",
    ad: "Yabancı Kar Amacı Gütmeyen Kuruluşların Ülkemizdeki Etkinlikleri",
  },
  {
    no: "475",
    ad: "Birlikler (3335 Sayılı Uluslar Arası Nitelikteki Teşekkülerin Kurulması Hakkında)",
  },
  {
    no: "476",
    ad: "Soydaş Dernekler",
  },
  {
    no: "477",
    ad: "Ülkemizde Kurulan Dernekler",
  },
  {
    no: "478",
    ad: "Derneklerin Denetlenmesi",
  },
  {
    no: "489",
    ad: "Dernekler İlgili Diğer İşler",
  },
  {
    no: "490",
    ad: "Yazı İşleri İşlemleri",
  },
  {
    no: "491",
    ad: "Yazı İşleri",
  },
  {
    no: "492",
    ad: "Dilekçeleri İzleme Ve Sonuçlandırma",
  },
  {
    no: "493",
    ad: "Genel İdare Ve Bölgesel Kuruluşlar, Kit, Özel İş Yerleri Gözetim Ve Denetimi İle İlgili İşler",
  },
  {
    no: "494",
    ad: "Vakıflarla İlişkiler (Sosyal Dayanıma Ve Yardımlaşma Vakfı)",
  },
  {
    no: "495",
    ad: "Tabii Afet, Genel Sağlık Ve Çevre Sağlığı Konuları İş Ve İşlemleri",
  },
  {
    no: "496",
    ad: "Tüketici Hakem Heyetleri Kararları",
  },
  {
    no: "497",
    ad: "İdare Kurulu İşlemleri",
  },
  {
    no: "499",
    ad: "Disiplin Kurulu Kararları Ve Disiplin İşlemler",
  },
  {
    no: "500",
    ad: "Bilirkişi Listelerinin Onaylanması",
  },
  {
    no: "501",
    ad: "Bayındırlık Ve İmar İşlemleri",
  },
  {
    no: "502",
    ad: "İdari Para Cezaları",
  },
  {
    no: "503",
    ad: "Taşınmaz Mal Zilyedliği İle İlgili Mevzuat Uygulamaları",
  },
  {
    no: "504",
    ad: "Muhtaçlık Ve Bakım Belgeleri",
  },
  {
    no: "505",
    ad: "Kamulaştırma İle İlgili İşlemler",
  },
  {
    no: "506",
    ad: "Yatırım İşleri",
  },
  {
    no: "507",
    ad: "Envanter Çalışmaları",
  },
  {
    no: "508",
    ad: "Yıllık İl Koordinasyon Kurulu Toplantıları",
  },
  {
    no: "509",
    ad: "Sarı Basın Kartları",
  },
  {
    no: "511",
    ad: "Yüksek Öğrenim İle İlgili İşler",
  },
  {
    no: "512",
    ad: "Ecri Misil Ve Tahliye (2886/75)",
  },
  {
    no: "513",
    ad: "Kızılay Derneğinden Yapılacak Alımlar (2886/77)",
  },
  {
    no: "514",
    ad: "Konuttan Çıkarılma (2946/8)",
  },
  {
    no: "515",
    ad: "Kullanma Yerlerinin Boşaltılması (634/Ek-2)",
  },
  {
    no: "516",
    ad: "Seçimlerle İlgili İş Ve İşlemler",
  },
  {
    no: "517",
    ad: "Mahalli İdareler İşlemleri",
  },
  {
    no: "518",
    ad: "Çevre İle İlgili İşlemler",
  },
  {
    no: "519",
    ad: "Şehit-Gazi İşlemleri",
  },
  {
    no: "520",
    ad: "Güvenlik",
  },
  {
    no: "521",
    ad: "İnsan Hakları",
  },
  {
    no: "523",
    ad: "İnternet Toplu Kullanım Sağlayıcıları İşlemleri",
  },
  {
    no: "529",
    ad: "Valilik Ve Kaymakamlık Diğer İşleri",
  },
  {
    no: "530",
    ad: "Güvenlik İşleri",
  },
  {
    no: "531",
    ad: "Planlarla İlgili İşlemler",
  },
  {
    no: "532",
    ad: "Terör Olayları İle İlgili İşlemler",
  },
  {
    no: "533",
    ad: "Yabancıların Mülk Edinimi",
  },
  {
    no: "534",
    ad: "Ohal Ve Sıkıyönetim Dönemine Ait İşlemler",
  },
  {
    no: "535",
    ad: "İç Güvenlik İşleri İle İlgili Koordinasyon İşlemleri",
  },
  {
    no: "536",
    ad: "Kontrollü Evrak",
  },
  {
    no: "549",
    ad: "İç Güvenlik İşleri İle İlgili İşlemler",
  },
  {
    no: "599",
    ad: "Belediye Ve Özel İdareler İle İlgili Diğer İşler",
  },
  {
    no: "600",
    ad: "Araştırma Ve Planlama İşleri (600-619)",
  },
  {
    no: "601",
    ad: "Teşkilatlanma İşleri",
  },
  {
    no: "603",
    ad: "Yatırım Programları",
  },
  {
    no: "604",
    ad: "Proje İşleri",
  },
  {
    no: "605",
    ad: "Araştırma İşleri",
  },
  {
    no: "606",
    ad: "Standardizasyon Çalışmaları",
  },
  {
    no: "607",
    ad: "Norm Kadro Çalışmaları",
  },
  {
    no: "608",
    ad: "İş Analizi",
  },
  {
    no: "609",
    ad: "Koordinasyon İşleri",
  },
  {
    no: "611",
    ad: "Çevre İşleri",
  },
  {
    no: "612",
    ad: "İç Kontrol Ve Ön Mali Kontrol İşleri",
  },
  {
    no: "619",
    ad: "Araştırma Ve Planlama İle İlgili Diğer İşler",
  },
  {
    no: "620",
    ad: "Basın Ve Halkla İlişkiler (620-639)",
  },
  {
    no: "621",
    ad: "Basın İşleri",
  },
  {
    no: "622",
    ad: "Talep Ve Şikayetler",
  },
  {
    no: "639",
    ad: "Basın Ve Halkla İlişkilerle İlgili Diğer İşler",
  },
  {
    no: "640",
    ad: "Hukuk İşleri (640-659)",
  },
  {
    no: "641",
    ad: "Dava İşleri",
  },
  {
    no: "642",
    ad: "İcra Takipleri",
  },
  {
    no: "643",
    ad: "Haciz İşlemleri",
  },
  {
    no: "644",
    ad: "İhtiyati Tedbir Uygulamaları",
  },
  {
    no: "645",
    ad: "Tebligat İşleri",
  },
  {
    no: "646",
    ad: "Vekaletname Ve Azilname İşleri",
  },
  {
    no: "647",
    ad: "Hukuki Ve İstişari Görüşler",
  },
  {
    no: "648",
    ad: "Soruşturmalarla İlgili Yazılar",
  },
  {
    no: "649",
    ad: "İdari Yargı Usulü Kanunu Kapsamındaki Talepler",
  },
  {
    no: "650",
    ad: "Bilirkişi Ve Ekspertiz İşleri",
  },
  {
    no: "651",
    ad: "Uzlaşma/Sulh İşleri",
  },
  {
    no: "652",
    ad: "Kamu Denetçiliği İşleri",
  },
  {
    no: "653",
    ad: "Arabuluculuk İşleri",
  },
  {
    no: "659",
    ad: "Hukukla İlgili Diğer İşler",
  },
  {
    no: "660",
    ad: "Teftiş/Denetim İşleri (660-679)",
  },
  {
    no: "661",
    ad: "Denetim Planı Ve Programları",
  },
  {
    no: "662",
    ad: "Görev Emirleri",
  },
  {
    no: "663",
    ad: "Denetim, İnceleme Ve Soruşturma İşleri",
  },
  {
    no: "664",
    ad: "İnceleme İşleri",
  },
  {
    no: "665",
    ad: "Soruşturma İşleri",
  },
  {
    no: "666",
    ad: "Araştırma İşleri",
  },
  {
    no: "667",
    ad: "İhbar Ve Suç Duyurusu İşleri",
  },
  {
    no: "679",
    ad: "Teftiş/Denetim İle İlgili Diğer İşler",
  },
  {
    no: "700",
    ad: "Bilgi Sistemleri (700-719)",
  },
  {
    no: "701",
    ad: "Kurulum İşlemleri",
  },
  {
    no: "702",
    ad: "Yazılım İşleri",
  },
  {
    no: "703",
    ad: "Bilgi İşletim Sistemleri Planlama Ve Değerlendirme",
  },
  {
    no: "704",
    ad: "Ağ Yönetimi İşleri",
  },
  {
    no: "705",
    ad: "Sistem Yönetimi İşleri",
  },
  {
    no: "706",
    ad: "Hizmet-Bakım İşleri",
  },
  {
    no: "707",
    ad: "Arızalar",
  },
  {
    no: "708",
    ad: "Kullanım Ve Erişim Yetkisi İşleri",
  },
  {
    no: "709",
    ad: "Abonelik",
  },
  {
    no: "710",
    ad: "E-Uygulama İşleri",
  },
  {
    no: "711",
    ad: "Bilgi Sistemleri İle İlgili Eğitim Ve Danışmanlık Hizmetleri",
  },
  {
    no: "712",
    ad: "Firmalarla İlgili İşlemler",
  },
  {
    no: "719",
    ad: "Bilgi Sistemleri İle İlgili Diğer İşler",
  },
  {
    no: "720",
    ad: "Dış İlişkiler (720-739)",
  },
  {
    no: "721",
    ad: "Uluslararası Hukuk İşleri",
  },
  {
    no: "722",
    ad: "Uluslararası Anlaşma Ve Sözleşmeler",
  },
  {
    no: "723",
    ad: "Ülkeler Hakkında Genel Bilgi Dosyaları",
  },
  {
    no: "724",
    ad: "Ülkelerle İlişkiler",
  },
  {
    no: "725",
    ad: "Türk Ve Müslüman Topluluklarla İlişkiler",
  },
  {
    no: "726",
    ad: "Ülkeler Arası Sorunlar",
  },
  {
    no: "727",
    ad: "Ülkeler Arası Temas Ve Ziyaretler",
  },
  {
    no: "728",
    ad: "Yardımlar",
  },
  {
    no: "730",
    ad: "Uluslararası Ve Bölgesel Kuruluşlarla İlişkiler",
  },
  {
    no: "731",
    ad: "Yurtdışı Görevlendirmeler",
  },
  {
    no: "732",
    ad: "Konsolosluk İşlemleri",
  },
  {
    no: "733",
    ad: "Türkiye'nin Tanıtımı Faaliyetleri",
  },
  {
    no: "739",
    ad: "Dış İlişkilerle İlgili Diğer İşler",
  },
  {
    no: "740",
    ad: "Avrupa Birliği İşleri (740-749)",
  },
  {
    no: "741",
    ad: "Avrupa Birliği Hukuku İşleri)",
  },
  {
    no: "742",
    ad: "Ab Karar Alma Mekanizması İle İlişkiler",
  },
  {
    no: "743",
    ad: "Gümrük Birliği Ve Ortaklık Organları",
  },
  {
    no: "744",
    ad: "Ab Katılım Süreci",
  },
  {
    no: "745",
    ad: "Topluluk Programları Ve Ajanslar",
  },
  {
    no: "746",
    ad: "Ab-Türkiye Mali İşbirliği",
  },
  {
    no: "747",
    ad: "Türkiye'nin Ab'ye Üye Ve Aday Ülkelerle İlişkileri",
  },
  {
    no: "748",
    ad: "Ab Ve Üye Ülke Teknik Yardım İşleri",
  },
  {
    no: "749",
    ad: "Avrupa Birliği İle İlgili Diğer İşler",
  },
  {
    no: "750",
    ad: "Emlak Ve Yapım İşleri (750-769)",
  },
  {
    no: "754",
    ad: "İmar İşleri",
  },
  {
    no: "755",
    ad: "Yapım İşleri",
  },
  {
    no: "757",
    ad: "Harita Ve Fotoğraflama İşleri",
  },
  {
    no: "770",
    ad: "Eğitim İşleri (770-799)",
  },
  {
    no: "771",
    ad: "Eğitim Planları",
  },
  {
    no: "772",
    ad: "Burs İşleri",
  },
  {
    no: "775",
    ad: "Kurslar",
  },
  {
    no: "776",
    ad: "Seminerler",
  },
  {
    no: "777",
    ad: "Eğitim Tesisleri",
  },
  {
    no: "778",
    ad: "Eğitim Araçları",
  },
  {
    no: "779",
    ad: "Rehberlik/Danışmanlık İşleri",
  },
  {
    no: "789",
    ad: "Eğitimle İlgili Diğer İşler",
  },
  {
    no: "799",
    ad: "Eğitimle İlgili Diğer İşler",
  },
  {
    no: "800",
    ad: "İdari Ve Sosyal İşler (800-819)",
  },
  {
    no: "801",
    ad: "Taşıt Ve İş Makineleri İşleri",
  },
  {
    no: "804",
    ad: "Belge Kayıt Ve Sevk İşleri",
  },
  {
    no: "806",
    ad: "Kütüphane Ve Dokümantasyon İşleri",
  },
  {
    no: "810",
    ad: "Sigorta İşleri",
  },
  {
    no: "811",
    ad: "İletişim Ve Haberleşme İşleri",
  },
  {
    no: "814",
    ad: "Kampanyalar",
  },
  {
    no: "819",
    ad: "İdari Ve Sosyal İşlerle İlgili Diğer İşler",
  },
  {
    no: "820",
    ad: "Tanıtım Ve Yayın İşleri (820-839)",
  },
  {
    no: "821",
    ad: "Sosyal, Kültürel Etkinlikler Ve Tanıtım İşleri",
  },
  {
    no: "822",
    ad: "Tanıtım İşleri",
  },
  {
    no: "823",
    ad: "Reklam Ve İlan İşleri",
  },
  {
    no: "824",
    ad: "Yayın İşleri",
  },
  {
    no: "825",
    ad: "Basım Ve Dağıtım İşleri",
  },
  {
    no: "826",
    ad: "Depolama Ve Dağıtım İşleri",
  },
  {
    no: "827",
    ad: "Yayın Satış İşlemleri",
  },
  {
    no: "828",
    ad: "Tercüme İşleri",
  },
  {
    no: "839",
    ad: "Tanıtım Ve Yayınla İlgili Diğer İşler",
  },
  {
    no: "840",
    ad: "Mali İşler (840-869)",
  },
  {
    no: "842",
    ad: "Bütçe Tahsisatı",
  },
  {
    no: "843",
    ad: "Mizan, Bilanço Ve Kesin Hesap İşleri",
  },
  {
    no: "844",
    ad: "Bütçe Dönem Gerçekleştirme Raporları",
  },
  {
    no: "845",
    ad: "Sayıştay İncelemeleri",
  },
  {
    no: "847",
    ad: "Kanuni Yükümlülük İşleri",
  },
  {
    no: "848",
    ad: "Personel Tahakkuk Ve Ödeme İşleri",
  },
  {
    no: "849",
    ad: "Banka İşleri",
  },
  {
    no: "851",
    ad: "Finansman Ve Fon Yönetimi İşleri",
  },
  {
    no: "852",
    ad: "Akreditif İşleri",
  },
  {
    no: "853",
    ad: "Kredi İşleri",
  },
  {
    no: "854",
    ad: "Sabit Kıymetlerin Takibi",
  },
  {
    no: "857",
    ad: "Saymanlık Ve Sayman Bildirimleri",
  },
  {
    no: "858",
    ad: "İdari Yaptırım/Para Cezası İşleri",
  },
  {
    no: "869",
    ad: "Diğer Mali İşler",
  },
  {
    no: "871",
    ad: "Makamın Konuşma Ve Açıklamaları",
  },
  {
    no: "872",
    ad: "Randevular",
  },
  {
    no: "873",
    ad: "Temas Ve Ziyaretler",
  },
  {
    no: "874",
    ad: "Günlük Programlar",
  },
  {
    no: "875",
    ad: "Mesajlar",
  },
  {
    no: "876",
    ad: "Davet Ve Tebrikler",
  },
  {
    no: "877",
    ad: "Protokol İşleri",
  },
  {
    no: "878",
    ad: "Resepsiyonlar",
  },
  {
    no: "879",
    ad: "Rezervasyonlar",
  },
  {
    no: "880",
    ad: "Törenler",
  },
  {
    no: "899",
    ad: "Özel Kalem Ve Protokolle İlgili Diğer İşler",
  },
  {
    no: "900",
    ad: "Personel İşleri (900-929)",
  },
  {
    no: "901",
    ad: "İş İstekleri",
  },
  {
    no: "902",
    ad: "Personel Alım İşleri",
  },
  {
    no: "903",
    ad: "Personel Özlük İşleri",
  },
  {
    no: "905",
    ad: "İşten Ayrılma, İstifa Ve İşe Son Verme",
  },
  {
    no: "906",
    ad: "İzin İşleri",
  },
  {
    no: "907",
    ad: "Kadro Ve Pozisyon İşleri",
  },
  {
    no: "908",
    ad: "Terfi Ve İntibak İşlemleri",
  },
  {
    no: "909",
    ad: "Sicil İşleri",
  },
  {
    no: "910",
    ad: "Mükafatlar Ve Cezalar",
  },
  {
    no: "911",
    ad: "Emeklilik İşlemleri",
  },
  {
    no: "912",
    ad: "Pasaport İşleri",
  },
  {
    no: "913",
    ad: "Vekalet İşlemleri",
  },
  {
    no: "914",
    ad: "Yabancı Uyruklu Personel İşleri",
  },
  {
    no: "915",
    ad: "Sendikalarla İlgili İşler",
  },
  {
    no: "916",
    ad: "Vakıf Ve Derneklerle İlgili İşler",
  },
  {
    no: "918",
    ad: "İş Sağlığı Ve İş Güvenliği İşleri",
  },
  {
    no: "919",
    ad: "İşçilerle İlgili Kurum Ve Kuruluşlara Gönderilen Bilgiler",
  },
  {
    no: "929",
    ad: "Personelle İlgili Diğer İşler",
  },
  {
    no: "930",
    ad: "Satınalma Ve Satış İşleri (930-949)",
  },
  {
    no: "931",
    ad: "Şartnameler",
  },
  {
    no: "932",
    ad: "Satınalma Komisyon Tutanak Ve Kararları",
  },
  {
    no: "933",
    ad: "Firma Bilgileri",
  },
  {
    no: "934",
    ad: "Alım İşi",
  },
  {
    no: "935",
    ad: "Demirbaş Alımları",
  },
  {
    no: "936",
    ad: "Gayrimenkul Alımı, Kiralanması Ve İşletilmesi",
  },
  {
    no: "937",
    ad: "Sarf Malzemesi Alımları",
  },
  {
    no: "938",
    ad: "Hizmet Alımları",
  },
  {
    no: "939",
    ad: "Müşteri İlişkileri",
  },
  {
    no: "940",
    ad: "Fiyatların Belirlenme Ve Tarife İşleri",
  },
  {
    no: "941",
    ad: "Satış Talepleri Ve Teyitleri",
  },
  {
    no: "942",
    ad: "Satış İşleri",
  },
  {
    no: "943",
    ad: "Hurda Ve İhtiyaç Fazlası Malzeme Satışları",
  },
  {
    no: "944",
    ad: "Gümrük İşleri",
  },
  {
    no: "945",
    ad: "Akreditif İşleri",
  },
  {
    no: "946",
    ad: "Ticari Belge İşleri",
  },
  {
    no: "947",
    ad: "Stok Kayıt Ve Kontrol İşleri",
  },
  {
    no: "948",
    ad: "Tanıtım Ve Pazarlama İşleri",
  },
  {
    no: "949",
    ad: "Satınalma Ve Satışla İlgili Diğer İşler",
  },
  {
    no: "950",
    ad: "Güvenlik İşleri, Afet Ve Acil Durum Yönetimi Ve Topyekün Savunma Sivil Hizmetleri (950-969)",
  },
  {
    no: "951",
    ad: "Güvenlik İşleri",
  },
  {
    no: "952",
    ad: "Afet Ve Acil Durum Yönetimi",
  },
  {
    no: "953",
    ad: "Topyekün Savunma Sivil Hizmetleri İşleri",
  },
  {
    no: "954",
    ad: "Tatbikatlar",
  },
  {
    no: "955",
    ad: "Yangın",
  },
  {
    no: "956",
    ad: "Sığınak",
  },
  {
    no: "957",
    ad: "Tatbikat",
  },
  {
    no: "969",
    ad: "Güvenlik İşleri, Afet Ve Acil Durum Yönetimi Ve Topyekün Savunma Sivil Hizmetleri İle İlgili Diğer İ",
  },
  {
    no: "970",
    ad: "Sosyal İşler Ve Sağlık İşleri",
  },
  {
    no: "971",
    ad: "Sosyal İşler",
  },
  {
    no: "972",
    ad: "Lojman İşleri",
  },
  {
    no: "974",
    ad: "Sosyal Yardımlar",
  },
  {
    no: "975",
    ad: "Sağlık İşleri",
  },
  {
    no: "999",
    ad: "Sağlık Ve Sosyal Konularda Diğer İşler",
  },
];
