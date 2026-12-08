const { expect } = require('@playwright/test');

require('dotenv').config();

const BASE_URL = process.env.BASE_URL;
class StaffPortalLogin{

    constructor(context, page){
        this.context = context;
        this.page = page;
        this.email = this.page.locator("#username");
        this.password = this.page.locator("#password");
        this.loginButton = this.page.locator("[class='login-btn']");
    }

    async goTo(){
        await this.page.goto(BASE_URL);
    }

    async validLogin(username, password){
        await this.goTo(BASE_URL);
        await this.email.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
        await expect(this.page).toHaveTitle("Openg2p");
    }


    async clickOnRespectiveModuleOnDashboard(moduleName){
        await this.page.locator("//div[normalize-space(text())='"+moduleName+"']").click();
    }

}

module.exports = StaffPortalLogin;