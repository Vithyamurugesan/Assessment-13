import { expect, Locator, Page } from "@playwright/test";

export class RegisterPage {
    readonly page: Page;
    readonly reglink: Locator;
    readonly gmale: Locator;
    readonly gfemale: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly email: Locator;
    readonly password: Locator;
    readonly confirmPassword: Locator;
    readonly registerButton: Locator;
    readonly rsucessmsg: Locator;
    readonly cbutton: Locator;
    readonly logoutlink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.reglink = this.page.getByRole("link", { name: "Register" });
        this.gmale = this.page.locator("#gender-male");
        this.gfemale = this.page.locator("#gender-female");
        this.firstName = this.page.locator("#FirstName");
        this.lastName = this.page.locator("#LastName");
        this.email = this.page.locator("#Email");
        this.password = this.page.locator("#Password");
        this.confirmPassword = this.page.locator("#ConfirmPassword");
        this.registerButton = this.page.locator("#register-button");
        this.rsucessmsg = this.page.locator(".result");
        this.cbutton = this.page.locator(".register-continue-button");
        this.logoutlink = this.page.getByRole("link", { name: "Log out" });
    }

    async launch(url: string) {
        await this.page.goto(url);
    }
    async clickRegister() {
        await this.reglink.click();
    }

    async clickGender() {
        await this.gfemale.check();
    }

    async enterFirstName(fname: string) {
        await this.firstName.fill(fname);
    }

    async enterLastName(lname: string) {
        await this.lastName.fill(lname);
    }

    async enterEmail(email: string) {
        await this.email.fill(email);
    }

    async enterPassword(password: string) {
        await this.password.fill(password);
    }

    async enterConfirmPassword(password: string) {
        await this.confirmPassword.fill(password);
    }

    async clickRegisterButton() {
        await this.registerButton.click();
    }

    async verifyRegistration() {
        await expect(this.rsucessmsg).toHaveText("Your registration completed");
    }

    async clickContinue() {
        await this.cbutton.click();
    }

    async verifyLogoutLink() {
        await expect(this.logoutlink).toBeVisible();
    }
}