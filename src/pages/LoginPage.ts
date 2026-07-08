import { expect, Locator, Page } from "@playwright/test";

export class LoginPage {
    readonly page: Page;
    readonly email: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;
    readonly logoutlink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.email = this.page.locator("#Email");
        this.password = this.page.locator("#Password");
        this.loginButton = this.page.locator("input.login-button");
        this.errorMessage = this.page.locator(".message-error");
        this.logoutlink = this.page.getByRole("link", { name: "Log out" });
    }

    async launch(url: string) {
        await this.page.goto(url);
    }

    async enterEmail(email: string) {
        await this.email.fill(email);
    }

    async enterPassword(password: string) {
        await this.password.fill(password);
    }

    async clickLoginButton() {
        await this.loginButton.click();
    }

    async verifyLoginSuccess() {
        await expect(this.logoutlink).toBeVisible();
    }

    async verifyLoginError() {
        await expect(this.errorMessage).toBeVisible();
    }
}