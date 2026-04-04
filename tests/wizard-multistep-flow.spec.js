const { test, expect } = require("@playwright/test");

const user = {
    fullName: "Sivera Kamishi",
    email: `sivera.kamishi+${Math.floor(Math.random() * 1_000_000) + 1}@email.com`,
    phone: "2125551234",
};
test.describe("Wizard multi-step flow", () => {
    test("Wizard multi-step full flow with valid ZIP Code", async ({ page }) => {
        await page.goto("/");
        await page.waitForTimeout(1000);

        await enterZipCodeAndClick(page,"10001");
        await page.waitForTimeout(1000);
        await page.getByText("Kitchen cabinets", { exact: true }).click();
        await page.waitForTimeout(1000);
        await page.getByRole("button", { name: /next/i }).first().click();
        await page.waitForTimeout(1000);
        await page.getByText("Replace all or most cabinets", { exact: true }).click();
        await page.waitForTimeout(1000);
        await page.getByRole("button", { name: /next/i }).first().click();
        await page.waitForTimeout(1000);
        await page.getByText("Single family home", {exact: true}).first().click();
        await page.waitForTimeout(1000);
        await page.getByRole("button", { name: /next/i }).first().click();
        await page.waitForTimeout(1000);
        await page.getByText("No").first().click();
        await page.waitForTimeout(1000);
        await page.getByRole("button", { name: /next/i }).first().click();
        await page.waitForTimeout(1000);
        await page.getByText("Yes").first().click();
        await page.waitForTimeout(1000);
        await page.getByRole("button", { name: /next/i }).first().click();
        await page.waitForTimeout(1000);
        await page.locator("input").first().fill("120");
        await page.waitForTimeout(1000);
        await page.getByRole("button", { name: /next/i }).first().click();
        await page.waitForTimeout(1000);
        await page.getByText(/\$10K.*\$30K|\$10,000.*\$30,000/i).first().click();
        await page.waitForTimeout(1000);
        await page.getByRole("button", { name: /next/i }).first().click();
        await page.waitForTimeout(1000);
        await page
            .getByRole("textbox", { name: /full name/i })
            .fill(user.fullName);
        await page
            .getByRole("textbox", { name: /email/i })
            .fill(user.email);
        await page.getByRole("button", { name: /next/i }).first().click();
        await page.waitForTimeout(1000);

        await page.getByRole("textbox", { name: /phone/i }).fill(user.phone);
        await page
            .getByRole("button", { name: /next|submit|get.*quote|finish/i })
            .first()
            .click();
        await page.waitForTimeout(1000);
        await page.locator('[data-autotest-button-submit-phone-number-is-correct]').first().click();
        await page.waitForTimeout(1000);
        await expect(
            page.getByRole("heading", {
                level: 4,
                name: /Thank you/i,
            })
        ).toBeVisible({ timeout: 15000 });
    });
    test("Flow with unsupported ZIP Code (without contractors)", async ({ page }) => {
        await page.goto("/");
        await page.waitForTimeout(1000);

        await enterZipCodeAndClick(page,"20000");
        await page.waitForTimeout(1000);
        await expect(
                page.getByRole("heading", {
                    level: 4,
                    name: /Unfortunately/i,
                })
            ).toBeVisible({ timeout: 15000 });
        await page.waitForTimeout(1000);
        await page
                .getByRole("textbox", { name: /email/i })
                .fill(user.email);
        await page.waitForTimeout(1000);
        await page
                .getByRole("button", { name: /next|submit|get.*quote|finish/i })
                .first()
                .click();
            await page.waitForTimeout(1000);
        await expect(
                page.getByRole("button", {
                   name: /Try another zip code/i,
                })
            ).toBeVisible({ timeout: 15000 });
    });
});

async function enterZipCodeAndClick(page,zipCode){
    await page.locator("#zipCode").fill("20000");
    await page.getByRole("button", { name: /get estimate/i }).first().click();
}