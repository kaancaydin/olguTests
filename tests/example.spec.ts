import { test, expect } from "@playwright/test";
import dotenv, { config } from "dotenv";
dotenv.config();

test("tasnif", async ({ page }) => {
  test.setTimeout(900000); //toplam test süresi 15dk, uzun işlemler için süre kaldırılmak için 0 konulmalı
  //variables
  const adminInfo = {
    name: process.env.ADMIN_USER ?? "",
    pw: process.env.ADMIN_PASSWORD ?? "",
  };
  const klasorBilgi = [
    { no: "954", ad: "Tatbikatlar" },
    {
      no: "969",
      ad: "Güvenlik İşleri, Afet Ve Acil Durum Yönetimi Ve Topyekün Savunma Sivil Hizmetleri İle İlgili Diğer İ",
    },
  ];

  const usernameDiv = page.getByRole("textbox", { name: "Kullanıcı Adı" });
  const pwDiv = page.getByRole("textbox", { name: "Şifre" });
  const birimAdi = "Başkan Yrd. 11 (Kemal Gültepe)";
  const groups = ["SİSTEM YÖNETİCİLERİ", "BAŞKAN YRD. 11 (KEMAL GÜLTEPE)"]; //erişim grupları
  const settings = { bolumlemeVal: "1", tur: "YILLIK" }; //sabit değer
  //-----------------------------------------------------------------------------------//
  await page.goto("https://e-belediye.cigli.bel.tr:88/ui/#/login");

  await usernameDiv.fill(adminInfo.name);
  await usernameDiv.press("Tab");
  await pwDiv.fill(adminInfo.pw);
  await pwDiv.press("Enter");
  await page.goto(
    "https://e-belediye.cigli.bel.tr:88/ui/#/modules/ebys/dosyatasnifplani",
  );
  await page.locator("#treeviewDosyaTasnifPlani").click(); //dosya tasnif planını aç
  await page.getByText(birimAdi).dblclick(); //birimin altını aç
  for (const k of klasorBilgi) {
    const klasor = page.getByText(k.no + " " + k.ad, { exact: true });
    //await page.waitForTimeout(1000);
    if ((await klasor.count()) === 0) {
      //üst klasör var mı kontrol
      console.log("Böyle bir klasör bulunmuyor", k.no + " " + k.ad);
      continue; // klasör yoksa listedeki diğer elemana geç aşağıdaki hiçbir işlemi uygulama, for döngüsüne girince continue koy.
    } else {
      await klasor.scrollIntoViewIfNeeded();
      await klasor.dblclick(); //varsa klasöre tıkla
      const altKlasor = page.locator(".k-in").filter({
        has: page.locator("span", {
          hasText: new RegExp(`^\\s*${k.ad}\\s*$`),
        }),
      });
      const altKlasorSayisi = await altKlasor.count();
      console.log("Alt klasör sayısı:", altKlasorSayisi);
      if (altKlasorSayisi === 0) {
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
      // 1. Yeni Kullanıcı Grubu (+) butonuna tıkla
      const erisimHakkiEkle = page.locator(
        'button[data-bind*="yeniKullaniciGrubu"]',
      );
      await erisimHakkiEkle.scrollIntoViewIfNeeded();
      await expect(erisimHakkiEkle).toBeVisible();
      await erisimHakkiEkle.click();

      // 2. Dialog ve içindeki listbox'ı (Seçiniz... kutusunu) yakala
      const dialog = page.getByRole("dialog", { name: /Erişim Hakkı/i });
      const grupDropdown = dialog.getByRole("listbox");

      await expect(grupDropdown).toBeVisible();
      await grupDropdown.click(); // <-- Eksik olan yer burasıydı, artık kutunun kendisine tıklıyor

      // 3. Listeden grubu seç
      const grupSecim = page.getByRole("option", {
        name: g,
        exact: true,
      });
      await expect(grupSecim).toBeVisible();
      await grupSecim.click();

      // 4. Dialog içindeki Tamam butonuna bas
      await dialog.getByRole("button", { name: "Tamam" }).click();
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
<<<<<<< HEAD
  await page.getByRole("textbox", { name: "Kullanıcı Adı" }).fill(process.env.ADMIN_USER ?? ""); 
  await page.getByRole("textbox", { name: "Şifre" }).fill(process.env.ADMIN_PASSWORD ?? "");
=======
  await page.getByRole("textbox", { name: "Kullanıcı Adı" }).fill(process.env.ADMIN_USER ?? "");
  await page.getByRole("textbox", { name: "Şifre" }).fill(process.env.ADMIN_PASSWORD ?? "");
>>>>>>> 97a597b (tasnifler yüklendi)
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
<<<<<<< HEAD
  await page.getByRole("textbox", { name: "Kullanıcı Adı" }).fill(process.env.ADMIN_USER ?? ""); 
  await page.getByRole("textbox", { name: "Şifre" }).fill(process.env.ADMIN_PASSWORD ?? "");
=======
  await page.getByRole("textbox", { name: "Kullanıcı Adı" }).fill(process.env.ADMIN_USER ?? "");
  await page.getByRole("textbox", { name: "Şifre" }).fill(process.env.ADMIN_PASSWORD ?? "");
>>>>>>> 97a597b (tasnifler yüklendi)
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
