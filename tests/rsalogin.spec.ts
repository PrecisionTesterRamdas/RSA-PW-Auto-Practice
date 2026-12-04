import { test, expect } from "@playwright/test";

test.describe.serial("Register & Login flow", () => {
  const email = `ram${Date.now()}@gmail.com`;
  test("RSA Register", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByText("Register here").click();
    await page.getByRole("textbox", { name: "First Name" }).fill("Ram11");
    await page.getByRole("textbox", { name: "Last Name" }).fill("Tester1");
    await page.getByRole("textbox", { name: "email@example.com" }).fill(email);
    await page
      .getByRole("textbox", { name: "enter your number" })
      .fill("1234567892");
    await page
      .locator("select[formcontrolname='occupation']")
      .selectOption("Engineer");
    await page.getByRole("radio", { name: "Male", exact: true }).click();
    await page.getByRole("textbox", { name: "Passsword" }).fill("Pass@1234");
    await page
      .getByRole("textbox", { name: "Confirm Password" })
      .fill("Pass@1234");
    await page.locator("input[formcontrolname='required']").check();
    await page.getByRole("button", { name: "Register" }).click();
    await expect(
      page.getByRole("heading", { name: "Account Created Successfully" }),
    ).toBeVisible();
  });

  test("login", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByRole("textbox", { name: "email@example.com" }).fill(email);
    await page
      .getByRole("textbox", { name: "enter your passsword" })
      .fill("Pass@1234");
    await page.getByRole("button", { name: "Login" }).click();
    await expect(
      page.getByRole("heading", { name: "ADIDAS ORIGINAL" }),
    ).toBeVisible();
  });

  test("New page handling", async ({ page, context }) => {
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByRole("textbox", { name: "email@example.com" }).fill(email);
    await page
      .getByRole("textbox", { name: "enter your passsword" })
      .fill("Pass@1234");
    await page.getByRole("button", { name: "Login" }).click();

    // Using Promise to handle new page
    const [newPage] = await Promise.all([
      context.waitForEvent("page"),
      page.getByRole("link", { name: "Meet Rahul Shetty in person" }).click(),
    ]);
    await newPage.waitForLoadState();
    await expect(newPage.getByRole("link", { name: "Home" })).toBeVisible();
    console.log(
      `Retrieved value is: ${await newPage.getByRole("link", { name: "Home" }).innerText()}`,
    );
  });
});
