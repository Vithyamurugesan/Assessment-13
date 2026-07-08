import { Given, When, Then } from "@cucumber/cucumber";
import { CustomWorld } from "../../world/CustomWorld";
import { getEnv } from "../../utils/envReader";

getEnv();

Given("the user is on the demowebshop login page", async function (this: CustomWorld) {
    await this.loginPage.launch(process.env.LOGIN_URL as string);
});

When("the user enter the username {string}", async function (this: CustomWorld, username: string) {
    await this.loginPage.enterEmail(username);
});

When("the user enter the password {string}", async function (this: CustomWorld, password: string) {
    await this.loginPage.enterPassword(password);
});

When("the user click the login button", async function (this: CustomWorld) {
    await this.loginPage.clickLoginButton();
});

Then("the user should see the {string}", async function (this: CustomWorld, result: string) {
    if (result === "success") {
        await this.loginPage.verifyLoginSuccess();
    } else {
        await this.loginPage.verifyLoginError();
    }
});