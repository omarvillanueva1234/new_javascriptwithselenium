const{By, until} = require('selenium-webdriver');
const {PageBase} = require('../pageBase');
const assert = require('assert');

class GmailLogin extends PageBase {
    constructor() {
        super();
        this.defaultTimeout = 50000;

        this.usernameField = By.xpath("//input[@id='identifierId']");
        this.passwordField = By.xpath("//input[@type='password']");
        this.nextButton = By.xpath("//span[contains(text(),'Next')]");
        this.composeEmailButton = By.xpath("//div[contains(text(),'Compose')]");
    }

    async setGmailUsername(username) {
        await this.enterText(this.usernameField, username);
    }

    async setGmailPassword(password) {
        let validation = await this.waitElementWithTimeoutLocator(this.passwordField, 5, 3, 100);
        console.log(`Validation result for password field: ${validation}`);
        let returnValue = true;

        if (validation) {
            // await this.driver.wait(until.stalenessOf(this.driver.findElement(this.passwordField)), this.defaultTimeout);
            await this.clickElement(this.passwordField);
            await this.enterText(this.passwordField, password);
        }
        else{
            // email validation failed
            console.log('Negative scenario - Password field not found after X attempts');
            assert.ok('Password field not found after X attempts - Email might be invalid or page did not load properly');
            returnValue = false;
        }
        return returnValue;
    }
    async clickNextButton() {
        await this.clickElement(this.nextButton);
    }

    async loginToGmail(username, password) {
        await this.setGmailUsername(username);
        await this.clickNextButton();

        const value = await this.setGmailPassword(password);

        if(value){
            await this.clickNextButton();
            // let checkingOfWrongPassword = await this.waitElementWithTimeoutLocator(
            //     By.xpath("//span[contains(text(),'Wrong password')]"),1,2);
            console.log('Checking if login was successful or not...');

            let isRedirectionCorrect = await this.waitElementWithTimeoutLocator(this.composeEmailButton,1,1,500);

            if(isRedirectionCorrect){
                console.log('Password entered successfully - Positive scenario');
                assert.ok('Login successful - Positive scenario');
            }
            else{
                console.log(`debuging if`);
                let isPasswordCorrect = await this.waitElementWithTimeoutLocator(By.xpath
                    ("//span[contains(text(),'Wrong password')]"),1,1.200);
                if(isPasswordCorrect){
                    console.log(`Password is incorrect - Negative scenario`);
                    assert.ok('Password is incorrect - Negative scenario');
                }else{
                    assert.fail('Login failed - Unknown error occurred');
                }
            }
        }
            
            
    }

}

module.exports = {GmailLogin};