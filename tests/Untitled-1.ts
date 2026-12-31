      await page.getByRole("button").nth(3).scrollIntoViewIfNeeded();
      await page.getByRole("button").nth(3).click(); //erişim hakkı ekle butonu
      console.log("Erişim hakkı ekle butonuna tıklandı");

      /* await expect(
        page
          .getByRole("dialog", {
            name: " Erişim Hakkı",
          })).toBeVisible();

      await page
        .getByRole("dialog", {
          name: " Erişim Hakkı",
        }).click(); */
      const grupSecim = page.getByRole("option", {
        //grupları seçme locator
        name: g,
        exact: true,
      });
      await expect(grupSecim).toBeVisible(); //görünür olana kadar bekle
      await grupSecim.click();
      console.log("Grup seçildi:", g);

      await expect(page.getByRole("button", { name: "Tamam" })).toBeVisible();
      await page.getByRole("button", { name: "Tamam" }).click();
      console.log("tamamlandı", g);