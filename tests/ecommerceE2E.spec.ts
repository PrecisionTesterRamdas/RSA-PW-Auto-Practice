import { test, expect } from "@playwright/test";

const email = "ram1796475085497@gmail.com";
const productToBuy = "ZARA COAT 3";
test("login", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login", {
    waitUntil: "domcontentloaded",
  });
  await page.getByRole("textbox", { name: "email@example.com" }).fill(email);
  await page
    .getByRole("textbox", { name: "enter your passsword" })
    .fill("Pass@1234");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(
    page.getByRole("heading", { name: "ADIDAS ORIGINAL" }),
  ).toBeVisible();
  await page
    .locator(".card-body")
    .filter({ has: page.getByRole("heading", { name: productToBuy }) })
    .getByRole("button", { name: "Add to Cart" })
    .click();
  await expect(
    page.getByRole("alert", { name: "Product Added To Cart" }),
  ).toBeVisible();
  console.log(
    await page
      .getByRole("alert", { name: "Product Added To Cart" })
      .innerText(),
  );
  await page.locator('button[routerlink="/dashboard/cart"]').click();
  await expect(
    page.locator(".cartSection").filter({ hasText: productToBuy }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Checkout" }).click();

  await page
    .locator(".field")
    .filter({ hasText: "Credit Card Number " })
    .getByRole("textbox")
    .fill("1234 2345 2345 1234");

  await page
    .locator(".field")
    .filter({ hasText: "Expiry Date " })
    .getByRole("combobox")
    .first()
    .selectOption({ value: "10" });

  await page
    .locator(".field")
    .filter({ hasText: "Expiry Date" })
    .getByRole("combobox")
    .last()
    .selectOption("31");
  await page.pause();
});
