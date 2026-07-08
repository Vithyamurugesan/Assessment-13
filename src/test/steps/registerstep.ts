import { CustomWorld } from './../../world/CustomWorld';
import { Given, When, Then } from "@cucumber/cucumber";
import { readRegisterData } from '../../utils/csvReader';
import {getEnv} from '../../utils/envReader';
getEnv();
const data = readRegisterData()[0];

Given("the user is on the demowebshop website", async function (this: CustomWorld) {
    await this.registerPage.launch(process.env.REGISTER_URL!);
});

When("the user click the register link", async function (this: CustomWorld) {
    await this.registerPage.clickRegister();
});

When("the user click the gender radio button", async function (this: CustomWorld) {
    await this.registerPage.clickGender();
});

When("the user enter the first name", async function (this: CustomWorld) {
    await this.registerPage.enterFirstName(data.firstName);
});

When("the user enetr the last name", async function (this: CustomWorld) {
    await this.registerPage.enterLastName(data.lastName);
});

When("the user enter the email", async function (this: CustomWorld) {
    const uniqueEmail = data.email.replace("@", `${Date.now()}@`);
    await this.registerPage.enterEmail(uniqueEmail);
});

When("the user enter the password", async function (this: CustomWorld) {
    await this.registerPage.enterPassword(data.password);
});

When("the user enter the confirmpassword", async function (this: CustomWorld) {
    await this.registerPage.enterConfirmPassword(data.confirmPassword);
});
When("the user click the register button", async function (this: CustomWorld) {
    await this.registerPage.clickRegisterButton();
});

Then("the user see the your registration completed", async function (this: CustomWorld) {
    await this.registerPage.verifyRegistration();
});

Then("click the continue button", async function (this: CustomWorld) {
    await this.registerPage.clickContinue();
});

Then("user can see logout link", async function (this: CustomWorld) {
    await this.registerPage.verifyLogoutLink();
});