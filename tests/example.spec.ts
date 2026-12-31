import { test, expect } from "@playwright/test";
import dotenv, { config } from "dotenv";
dotenv.config();

test("tasnif", async ({ page }) => {
  test.setTimeout(0); //toplam test süresi 15dk, uzun işlemler için süre kaldırılmak için 0 konulmalı
  //variables
  const adminInfo = {
    name: process.env.ADMIN_USER ?? "",
    pw: process.env.ADMIN_PASSWORD ?? "",
  };
  const klasorBilgi = [
    { no: "010", ad: "Mevzuat İşleri" },
    { no: "020", ad: "Olurlar" },
    { no: "030", ad: "Anlaşma Ve Protokol İşleri" },
    { no: "040", ad: "Faaliyet Raporları" },
    { no: "041", ad: "Brifing Ve Bilgi Notları" },
    { no: "042", ad: "İstatistikler" },
    { no: "044", ad: "Anketler" },
    { no: "045", ad: "Görüşler" },
    { no: "050", ad: "Kurul İşleri" },
    { no: "051", ad: "Toplantı Ve Etkinlik İşleri" },
    { no: "060", ad: "Kalite Yönetimi İşleri" },
    { no: "100", ad: "Belediye Ve Özel İdare İşleri (Genel)" },
    { no: "105", ad: "Meclis İşleri" },
    { no: "110", ad: "Encümen İşleri" },
    { no: "115", ad: "İmar Ve Şehircilik İşleri" },
    { no: "120", ad: "Kültürel Ve Sosyal İşler" },
    { no: "125", ad: "Evlendirme İşlemleri" },
    { no: "130", ad: "Sağlık İşleri" },
    { no: "135", ad: "Cenaze Hizmetleri" },
    { no: "140", ad: "Hayvan Sağlığı Ve Veterinerlik İşleri" },
    { no: "145", ad: "Tarımsal Hizmetler Ve Kırsal Kalkınma İle İlgili İşler" },
    { no: "150", ad: "Park Bahçe Ve Yeşil Alanlar İle İlgli İşler" },
    { no: "155", ad: "Çevre Koruma Ve Kontrol İşleri" },
    { no: "160", ad: "Yapım Ve Bakım Onarım İşleri" },
    { no: "165", ad: "Zabıta İş Ve İşlemleri" },
    { no: "170", ad: "İşyeri Açma Ve Çalışma Ruhsatı İşlemleri" },
    { no: "175", ad: "Ölçü Ve Ölçü Aletleri İle İlgili İşler" },
    { no: "180", ad: "İtfaiye İşleri" },
    { no: "190", ad: "Gelir (Tarh, Tahakkuk Ve Tahsilat) İşleri" },
    { no: "195", ad: "Ekonomik Hizmet İşleri" },
    { no: "210", ad: "Ulaşım İşleri" },
    { no: "220", ad: "Su Ve Kanalizasyon İşleri" },
    { no: "225", ad: "Doğalgaz İşleri" },
    { no: "599", ad: "Belediye Ve Özel İdareler İle İlgili Diğer İşler" },
    { no: "600", ad: "Araştırma Ve Planlama İşleri (600-619)" },
    { no: "601", ad: "Teşkilatlanma İşleri" },
    { no: "602", ad: "Plan Ve Program İşleri" },
    { no: "604", ad: "Proje İşleri" },
    { no: "605", ad: "Araştırma İşleri" },
    { no: "609", ad: "Koordinasyon İşleri" },
    { no: "610", ad: "Soru Önergeleri" },
    { no: "611", ad: "Çevre İşleri" },
    { no: "612", ad: "İç Kontrol Ve Ön Mali Kontrol İşleri" },
    { no: "619", ad: "Araştırma Ve Planlama İle İlgili Diğer İşler" },
    { no: "620", ad: "Basın Ve Halkla İlişkiler (620-639)" },
    { no: "621", ad: "Basın İşleri" },
    { no: "622", ad: "Talep Ve Şikayetler" },
    { no: "639", ad: "Basın Ve Halkla İlişkilerle İlgili Diğer İşler" },
    { no: "640", ad: "Hukuk İşleri (640-659)" },
    { no: "641", ad: "Dava İşleri" },
    { no: "645", ad: "Tebligat İşleri" },
    { no: "646", ad: "Vekaletname Ve Azilname İşleri" },
    { no: "650", ad: "Bilirkişi Ve Ekspertiz İşleri" },
    { no: "651", ad: "Uzlaşma/Sulh İşleri" },
    { no: "652", ad: "Kamu Denetçiliği İşleri" },
    { no: "653", ad: "Arabuluculuk İşleri" },
    { no: "659", ad: "Hukukla İlgili Diğer İşler" },
    { no: "660", ad: "Teftiş/Denetim İşleri (660-679)" },
    { no: "661", ad: "Denetim Planı Ve Programları" },
    { no: "662", ad: "Görev Emirleri" },
    { no: "663", ad: "Denetim, İnceleme Ve Soruşturma İşleri" },
    { no: "667", ad: "İhbar Ve Suç Duyurusu İşleri" },
    { no: "679", ad: "Teftiş/Denetim İle İlgili Diğer İşler" },
    { no: "700", ad: "Bilgi Sistemleri (700-719)" },
    { no: "702", ad: "Yazılım İşleri" },
    { no: "703", ad: "Bilgi İşletim Sistemleri Planlama Ve Değerlendirme" },
    { no: "704", ad: "Ağ Yönetimi İşleri" },
    { no: "705", ad: "Sistem Yönetimi İşleri" },
    { no: "708", ad: "Kullanım Ve Erişim Yetkisi İşleri" },
    { no: "710", ad: "E-Uygulama İşleri" },
    { no: "719", ad: "Bilgi Sistemleri İle İlgili Diğer İşler" },
    { no: "720", ad: "Dış İlişkiler (720-739)" },
    { no: "721", ad: "Uluslararası Hukuk İşleri" },
    { no: "724", ad: "Ülkelerle İlişkiler" },
    { no: "730", ad: "Uluslararası Ve Bölgesel Kuruluşlarla İlişkiler" },
    { no: "739", ad: "Dış İlişkilerle İlgili Diğer İşler" },
    { no: "740", ad: "Avrupa Birliği İşleri (740-749)" },
    { no: "741", ad: "Avrupa Birliği Hukuku İşleri" },
    { no: "742", ad: "Ab Karar Alma Mekanizması İle İlişkiler" },
    { no: "743", ad: "Gümrük Birliği Ve Ortaklık Organları" },
    { no: "744", ad: "Ab Katılım Süreci" },
    { no: "745", ad: "Topluluk Programları Ve Ajanslar" },
    { no: "746", ad: "Ab-Türkiye Mali İşbirliği" },
    { no: "748", ad: "Ab Ve Üye Ülke Teknik Yardım İşleri" },
    { no: "749", ad: "Avrupa Birliği İle İlgili Diğer İşler" },
    { no: "750", ad: "Emlak Ve Yapım İşleri (750-769)" },
    { no: "751", ad: "Toplulaştırma İşleri" },
    { no: "752", ad: "Kamulaştırma Ve İrtifak Hakkı İşleri" },
    { no: "753", ad: "Kadastro İşleri" },
    { no: "754", ad: "İmar İşleri" },
    { no: "755", ad: "Yapım İşleri" },
    { no: "756", ad: "Taşınmaz İşleri" },
    { no: "757", ad: "Harita Ve Fotoğraflama İşleri" },
    { no: "769", ad: "Emlak Ve Yapımla İlgili Diğer İşler" },
    { no: "770", ad: "Eğitim İşleri (770-799)" },
    { no: "771", ad: "Eğitim Planları" },
    { no: "772", ad: "Burs İşleri" },
    { no: "773", ad: "Staj İşleri" },
    { no: "774", ad: "Eğitimler" },
    { no: "779", ad: "Rehberlik/Danışmanlık İşleri" },
    { no: "799", ad: "Eğitimle İlgili Diğer İşler" },
    { no: "800", ad: "İdari Ve Sosyal İşler (800-819)" },
    { no: "801", ad: "Taşıt Ve İş Makineleri İşleri" },
    { no: "802", ad: "Ulaşım Ve Servis İşleri" },
    { no: "803", ad: "Resmi Mühür İşleri" },
    { no: "804", ad: "Belge Kayıt Ve Sevk İşleri" },
    { no: "805", ad: "Bilgi, Belge Ve Arşiv Yönetimi" },
    { no: "806", ad: "Kütüphane Ve Dokümantasyon İşleri" },
    { no: "807", ad: "Bakım Ve Onarım İşleri" },
    { no: "808", ad: "Temizlik İşleri" },
    { no: "809", ad: "Taşınır Mal İşleri" },
    { no: "810", ad: "Sigorta İşleri" },
    { no: "811", ad: "İletişim Ve Haberleşme İşleri" },
    { no: "812", ad: "Çevre Düzenleme İşleri" },
    { no: "813", ad: "Sosyal İşler" },
    { no: "814", ad: "Kampanyalar" },
    { no: "815", ad: "Sosyal Yardım İşleri" },
    { no: "819", ad: "İdari Ve Sosyal İşlerle İlgili Diğer İşler" },
    { no: "820", ad: "Tanıtım Ve Yayın İşleri (820-839)" },
    { no: "821", ad: "Sosyal, Kültürel Etkinlikler Ve Tanıtım İşleri" },
    { no: "823", ad: "Reklam Ve İlan İşleri" },
    { no: "824", ad: "Yayın İşleri" },
    { no: "825", ad: "Basım Ve Dağıtım İşleri" },
    { no: "828", ad: "Tercüme İşleri" },
    { no: "839", ad: "Tanıtım Ve Yayınla İlgili Diğer İşler" },
    { no: "840", ad: "Mali İşler (840-869)" },
    { no: "841", ad: "Bütçe Hazırlama Ve Uygulama İşleri" },
    { no: "843", ad: "Mizan, Bilanço Ve Kesin Hesap İşleri" },
    { no: "845", ad: "Sayıştay İncelemeleri" },
    { no: "846", ad: "Emanet İşleri" },
    { no: "849", ad: "Banka İşleri" },
    { no: "850", ad: "Kıymetli Evrak İşleri" },
    { no: "851", ad: "Finansman Ve Fon Yönetimi İşleri" },
    { no: "853", ad: "Kredi İşleri" },
    { no: "855", ad: "Borç Ve Alacak İşleri" },
    { no: "856", ad: "Harcama Yetkilisi Ve Gerçekleştirme Görevlisi İşleri" },
    { no: "857", ad: "Saymanlık Ve Sayman Bildirimleri" },
    { no: "858", ad: "İdari Yaptırım/Para Cezası İşleri" },
    { no: "869", ad: "Diğer Mali İşler" },
    { no: "870", ad: "Özel Kalem Ve Protokol İşleri (870-899)" },
    { no: "871", ad: "Makamın Konuşma Ve Açıklamaları" },
    { no: "872", ad: "Randevular" },
    { no: "873", ad: "Temas Ve Ziyaretler" },
    { no: "874", ad: "Günlük Programlar" },
    { no: "876", ad: "Davet Ve Tebrikler" },
    { no: "877", ad: "Protokol İşleri" },
    { no: "878", ad: "Resepsiyonlar" },
    { no: "879", ad: "Rezervasyonlar" },
    { no: "880", ad: "Törenler" },
    { no: "899", ad: "Özel Kalem Ve Protokolle İlgili Diğer İşler" },
    { no: "900", ad: "Personel İşleri (900-929)" },
    { no: "901", ad: "İş İstekleri" },
    { no: "902", ad: "Personel Alım İşleri" },
    { no: "903", ad: "Personel Özlük İşleri" },
    { no: "907", ad: "Kadro Ve Pozisyon İşleri" },
    { no: "912", ad: "Pasaport İşleri" },
    { no: "914", ad: "Yabancı Uyruklu Personel İşleri" },
    { no: "915", ad: "Sendikalarla İlgili İşler" },
    { no: "916", ad: "Vakıf Ve Derneklerle İlgili İşler" },
    { no: "917", ad: "Sosyal Güvence Kapsamında Yapılan İşler" },
    { no: "918", ad: "İş Sağlığı Ve İş Güvenliği İşleri" },
    { no: "920", ad: "Performans Değerlendirme İşleri" },
    { no: "929", ad: "Personelle İlgili Diğer İşler" },
    { no: "930", ad: "Satınalma Ve Satış İşleri (930-949)" },
    { no: "933", ad: "Firma Bilgileri" },
    { no: "934", ad: "Alım İşi" },
    { no: "939", ad: "Müşteri İlişkileri" },
    { no: "940", ad: "Fiyatların Belirlenme Ve Tarife İşleri" },
    { no: "941", ad: "Satış Talepleri Ve Teyitleri" },
    { no: "942", ad: "Satış İşleri" },
    { no: "944", ad: "Gümrük İşleri" },
    { no: "945", ad: "Akreditif İşleri" },
    { no: "946", ad: "Ticari Belge İşleri" },
    { no: "947", ad: "Stok Kayıt Ve Kontrol İşleri" },
    { no: "948", ad: "Tanıtım Ve Pazarlama İşleri" },
    { no: "949", ad: "Satınalma Ve Satışla İlgili Diğer İşler" },
    {
      no: "950",
      ad: "Güvenlik İşleri, Afet Ve Acil Durum Yönetimi Ve Topyekün Savunma Sivil Hizmetleri (950-969)",
    },
    { no: "951", ad: "Güvenlik İşleri" },
    { no: "952", ad: "Afet Ve Acil Durum Yönetimi" },
    { no: "953", ad: "Topyekün Savunma Sivil Hizmetleri İşleri" },
    { no: "954", ad: "Tatbikatlar" },
    {
      no: "969",
      ad: "Güvenlik İşleri, Afet Ve Acil Durum Yönetimi Ve Topyekün Savunma Sivil Hizmetleri İle İlgili Diğer İ",
    },
  ];
  const usernameDiv = page.getByRole("textbox", { name: "Kullanıcı Adı" });
  const pwDiv = page.getByRole("textbox", { name: "Şifre" });
  const birimAdi = "Başkan Yrd. 9 (Hamza Duran)";
  const groups = ["SİSTEM YÖNETİCİLERİ", "BŞK. YRD. (HAMZA DURAN)"]; //erişim grupları
  const settings = { bolumlemeVal: "1", tur: "YILLIK" }; //sabit değer
  const urls =
    "https://e-belediye.cigli.bel.tr:88/ui/#/modules/ebys/dosyatasnifplani";
  //-----------------------------------------------------------------------------------//
  await page.goto(urls);
  await usernameDiv.fill(adminInfo.name);
  await usernameDiv.press("Tab");
  await pwDiv.fill(adminInfo.pw);
  await pwDiv.press("Enter");

  await page.locator("#treeviewDosyaTasnifPlani").click(); //dosya tasnif planını aç
  await page.getByText(birimAdi).dblclick(); //birimin altını aç
  for (const k of klasorBilgi) {
    const klasor = page.getByText(k.no + " " + k.ad, { exact: true });
    if ((await klasor.count()) === 0) {
      //üst klasör var mı kontrol
      console.log("Böyle bir klasör bulunmuyor", k.no + " " + k.ad);
      continue; // klasör yoksa listedeki diğer elemana geç aşağıdaki hiçbir işlemi uygulama, for döngüsüne girince continue koy.
    } else {
      await klasor.scrollIntoViewIfNeeded();
      await klasor.dblclick(); //varsa klasöre çift tıkla
      const escapedAd = k.ad.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const altKlasor = page
        .locator(".k-in")
        .filter({ has: page.locator("a.fa-folder, a.fa-folder-open") })
        .filter({
          has: page.locator("span", {
            hasText: new RegExp(`^\\s*${escapedAd}\\s*$`),
          }),
        });
      const altKlasorVarMi = await altKlasor
        .waitFor({ state: "visible", timeout: 600 }) //görüne kadar beklet
        .then(() => true)
        .catch(() => false);
      console.log("Alt klasör durumu:", altKlasorVarMi);
      if (!altKlasorVarMi) {
        await page.getByRole("button").nth(1).click();
        //await page.getByRole("link", { name: "  Yeni Klasör" }).click(); //tıklamıyor!!
        await page
          .locator('a[data-i18n="ebys.dosyatasnifplani.yeniklasor"]')
          .click(); //yeni klasör butonu, üstteki ile değiştirildi
        await page
          .getByText(
            "OTOMATİK BÖLÜMLEME YAPILMASINselectSeçiniz...OTOMATİK BÖLÜMLEME",
          )
          .click();
        const tur = page.getByRole("option", {
          name: settings.tur,
          exact: true,
        }); //tür locator(yıllık)
        await expect(tur).toBeVisible(); //görünür olmasını bekle
        await tur.scrollIntoViewIfNeeded(); //gerekirse aşağı kaydır
        await tur.click(); //tıkla
        const bolumlemeDegeri = page.getByRole("textbox").nth(2);
        console.log(
          "Bölümleme değeri input:",
          await bolumlemeDegeri.isEnabled(),
        );
        await expect(bolumlemeDegeri).toBeEnabled(); //tür seçildikten sonra input aktif olana kadar bekle
        await bolumlemeDegeri.click();
        await bolumlemeDegeri.fill(settings.bolumlemeVal);
        await page.getByRole("button", { name: "Tamam" }).click();

        console.log("alt klasör oluşturuldu", k.ad, altKlasor); //alt klasör oluşturuldu
      } else {
        console.log("alt klasör zaten var", k.ad, altKlasor); //üst ve alt klasörler zaten var, erişim gruplarını kontrol et
      }
      //await klasor.dblclick(); sorun olursa en son acacagımız klasörü kapatmak için bunu kullanacagız ama su an spesifik olarak bulamıyor
    }

    for (const g of groups) {
      const isGroupExist = page.getByRole("cell", { name: g });
      if ((await isGroupExist.count()) > 0) {
        console.log("bu grup zaten yer alıyor", g); //gruplar var mı sırayla kontrol et
        continue;
      }
      const erisimHakkiEkle = page.locator(
        //yeni erişim hakkı ekleme butonu (+)
        'button[data-bind*="yeniKullaniciGrubu"]',
      );
      await erisimHakkiEkle.scrollIntoViewIfNeeded(); //aşağıda kalırsa oraya kaydır
      await expect(erisimHakkiEkle).toBeVisible();
      await erisimHakkiEkle.click();
      console.log("erişim hakkı ekle butonuna tıkladı");

      const dialog = page.getByRole("dialog", { name: /Erişim Hakkı/i }); // Dialog ve içindeki listbox'ı (Seçiniz... kutusunu) yakala
      const grupDropdown = dialog.getByRole("listbox");

      await expect(grupDropdown).toBeVisible();
      await grupDropdown.click();

      const grupSecim = page.getByRole("option", {
        //erişim grubunu seç
        name: g,
        exact: true,
      });
      await expect(grupSecim).toBeVisible();
      await grupSecim.click();

      await dialog.getByRole("button", { name: "Tamam" }).click(); // işlemi tamamla
      console.log(`EKLENDİ: ${g}`);
      await expect(dialog).toBeHidden();
    }
  }
});

test("giris", async ({ page }) => {
  const adminInfo = {
    name: process.env.ADMIN_USER ?? "",
    pw: process.env.ADMIN_PASSWORD ?? "",
  };
  await page.goto("https://e-belediye.cigli.bel.tr:88/ui/");
  await page
    .getByRole("textbox", { name: "Kullanıcı Adı" })
    .fill(adminInfo.name);
  await page.getByRole("textbox", { name: "Şifre" }).fill(adminInfo.pw);
  await page.getByRole("textbox", { name: "Şifre" }).press("Enter");
  console.log("giriş başarılı");
});

test("testErisim", async ({ page }) => {
  const groups = ["SİSTEM YÖNETİCİLERİ", "BAŞKAN YRD. 10 (HARBİ KURT)"];
  await page.goto("https://e-belediye.cigli.bel.tr:88/ui/#/login");
  await page
    .getByRole("textbox", { name: "Kullanıcı Adı" })
    .fill(process.env.ADMIN_USER ?? "");
  await page
    .getByRole("textbox", { name: "Şifre" })
    .fill(process.env.ADMIN_PASSWORD ?? "");
  await page.goto(
    "https://e-belediye.cigli.bel.tr:88/ui/#/modules/ebys/dosyatasnifplani",
  );
  await page.getByText("Başkan Yrd. 10 (Harbi Kurt)").dblclick();
  await page.getByText("044 Anketler").click();
  for (const g of groups) {
    await page.getByRole("button").nth(3).click();
    console.log("Grup:", g);
    console.log("Eşleşme:", await page.getByText(g, { exact: true }).count());
    const dropdown = await page
      .locator(".k-animation-container")
      .allTextContents();

    console.log(dropdown[0]);
    await page.pause();
  }
});

test("testFull", async ({ page }) => {
  await page.goto(
    "https://e-belediye.cigli.bel.tr:88/ui/#/modules/ebys/dosyatasnifplani",
  );
  await page.goto("https://e-belediye.cigli.bel.tr:88/ui/#/login");
  await page
    .getByRole("textbox", { name: "Kullanıcı Adı" })
    .fill(process.env.ADMIN_USER ?? "");
  await page
    .getByRole("textbox", { name: "Şifre" })
    .fill(process.env.ADMIN_PASSWORD ?? "");
  await page.getByText("Başkan Yrd. 10 (Harbi Kurt)").dblclick();
  await page.locator("span").filter({ hasText: "Burs İşleri" }).first().click();
  await page.getByText("772 Burs İşleri").dblclick();
  await page.getByRole("button").nth(1).click();
  await page.getByRole("link", { name: "  Yeni Klasör" }).click();
  await page
    .getByText(
      "OTOMATİK BÖLÜMLEME YAPILMASINselectSeçiniz...OTOMATİK BÖLÜMLEME",
    )
    .click();
  await page.getByRole("option", { name: "YILLIK" }).click();
  await page.getByRole("textbox").nth(2).click();
  await page
    .locator(
      '.k-webkit > .page-sidebar-hide > [id="4be83d43-449b-4f01-8895-c673f3b79f73"] > .modal-dialog > .modal-content > .modal-body > .bootstrap-dialog-body > .bootstrap-dialog-message > dıv > .col-md-12 > .form-body > dıv:nth-child(8) > .col-md-8',
    )
    .last()
    .dblclick();
  await page.getByRole("textbox").nth(2).fill("1");
  await page.getByRole("button", { name: "Tamam" }).click();
  await page.getByRole("button").nth(3).click();
  await page
    .locator("span")
    .filter({ hasText: /^Seçiniz\.\.\.$/ })
    .click();
  await page.getByRole("option", { name: "SİSTEM YÖNETİCİLERİ" }).click();
  await page.getByRole("button", { name: "Tamam" }).click();
  await page.getByRole("button").nth(3).click();
  await page
    .locator("span")
    .filter({ hasText: /^Seçiniz\.\.\.$/ })
    .click();
  await page
    .getByRole("option", { name: "BAŞKAN YRD. 10 (HARBİ KURT)" })
    .click();
  await page.getByRole("button", { name: "Tamam" }).click();
});
