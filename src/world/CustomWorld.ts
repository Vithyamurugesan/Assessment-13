import {World} from "@cucumber/cucumber";
import {Browser,BrowserContext,Page} from "@playwright/test";
import {RegisterPage} from "../pages/RegisterPage";
import {LoginPage} from "../pages/LoginPage";

export class CustomWorld extends World{
    browser!:Browser;
    browserContext!:BrowserContext;
    page!:Page;
    registerPage!:RegisterPage;
    loginPage!:LoginPage;
}
