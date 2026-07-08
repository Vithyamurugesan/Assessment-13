import {Before,After,Status} from "@cucumber/cucumber";
import { chromium,Browser,Page } from "@playwright/test";
import {CustomWorld} from "../world/CustomWorld";
import {RegisterPage} from "../pages/RegisterPage";
import {LoginPage} from "../pages/LoginPage";


Before(async function(this:CustomWorld){
    this.browser=await chromium.launch({headless:false});
    this.browserContext=await this.browser.newContext();
    this.page=await this.browserContext.newPage();

    this.registerPage=new RegisterPage(this.page);
    this.loginPage=new LoginPage(this.page);


  
});

After(async function ({pickle,result}) {
    console.log(result?.status);
    //Screenshot
    if(result?.status==Status.PASSED){
        const img1=await this.page.screenshot({path:`./reports/passedscreenshot/${pickle.name}.png`,type:'png'});
        await this.attach(img1,"image/png");
    }
    else if(result?.status==Status.FAILED){
        const img2=await this.page.screenshot({path:`./reports/failedscreenshot/${pickle.name}.png`,type:'png'});
        await this.attach(img2,"image/png");
    }

    await this.page.close();
    await this.browserContext.close();
    await this.browser.close();

})