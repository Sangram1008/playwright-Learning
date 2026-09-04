import { expect, test } from "@playwright/test";

const url = "https://rahulshettyacademy.com/client";
const email = "johnjoe123@gmail.com";
const password = "Iamking@000";
const productName = "ZARA COAT 3";

const firstName = "John";
const lastName = "Joe";
const phoneNumber = "9876543210";


test("@Webst Client App login", async ({ page }) => {

    await page.goto(url);

    await page.locator("#userEmail").fill(email);
    await page.locator("#userPassword").fill(password);
    await page.locator("#login").click();

    await page.waitForLoadState("networkidle");

    const products = page.locator(".card-body");
    await page.locator(".card-body b").first().waitFor();
    const productCount = await products.count();
    for (let i = 0; i < productCount; ++i) {
        const element = await products.nth(i).locator("b").textContent();
        if (element === productName) {
            await products.nth(i).locator("text = Add To Cart").click();
            break;
        }
    }

    await page.locator("[routerlink*='cart']").click();

    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();

    expect(bool).toBeTruthy();

    await page.locator("text=Checkout").click();

    await page.getByPlaceholder('Select Country').pressSequentially("ind", { delay: 150 })
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator("button").count();
    for (let i = 0; i < optionsCount; ++i) {
        const text = await dropdown.locator("button").nth(i).textContent();
        if (text === " India") {
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }

    const countryInput = page.getByPlaceholder("Select Country");
    await expect(countryInput).toHaveValue("India");


    await expect(
        page.locator(".user__name label")
    ).toHaveText(email);

    const cvvInput = page.locator(".field.small").filter({ hasText: "CVV Code" }).locator("input");
    await cvvInput.fill("344");

    const nameonCard = page.locator(".field").filter({ hasText: "Name on Card" }).locator("input");
    await nameonCard.fill(firstName + " " + lastName);

    const placeOrder = page.getByText("Place Order", { exact: true });

    await expect(placeOrder).toBeVisible();
    await expect(placeOrder).toBeEnabled();

    await placeOrder.click();
    await page.waitForLoadState('domcontentloaded');

    const getSuccessOrderPage = page.locator("td .hero-primary");
    expect(getSuccessOrderPage).toBeVisible();
    expect(getSuccessOrderPage).toHaveText(" Thankyou for the order. ");

    const getOrderId = page.locator(".em-spacer-1 .ng-star-inserted");
    const getOrderText = await getOrderId.textContent();


    const goToOrderPage = page.locator("[routerlink*='/myorders']");
    await goToOrderPage.first().click();

    await page.locator("tbody").waitFor();

    const rows = await page.locator("tbody tr");

    for (let i = 0; i < await rows.count(); ++i) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (getOrderText?.includes(rowOrderId ?? "")) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(getOrderText?.includes(orderIdDetails ?? "")).toBeTruthy();

});