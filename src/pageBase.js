const { until, By } = require('selenium-webdriver');
const driverManager = require('./driverManager');

class PageBase {

    constructor() {
        this.defaultTimeout = 2000; // ms
    }

    get driver() {
        return driverManager.getDriver();
    }

    async openBrowser(browser, url) {
        await driverManager.openBrowser(browser, url);
    }

    async quit() {
        await driverManager.quit();
    }

    async clickElement(locator) {
        const element = await this.driver.wait(until.elementLocated(locator), this.defaultTimeout);
        await element.click();
        
    }

    async enterText(locator, text) {
        const element = await this.driver.wait(until.elementLocated(locator), this.defaultTimeout);
        await element.sendKeys(text);
    }

    async waitElement(locator) {
        const element = await this.driver.wait(until.elementLocated(locator), this.defaultTimeout);
        await this.driver.wait(until.elementIsVisible(element), this.defaultTimeout);

    }

    async isElementDisplayed(locator) {
        const element = await this.driver.wait(until.elementLocated(locator), this.defaultTimeout);
        return await element.isDisplayed();
    }

    async waitElementWithTimeoutLocator(locator, timeoutSeconds = 1, maxAttempts = 3, sleepvalue = 500) {
        let attempts = 0;

        while(attempts < maxAttempts) {

            try {
                console.log(`debuging here`);
                const element = await this.driver.wait(until.elementLocated(locator), timeoutSeconds * 1000);
                if(element.isDisplayed()){
                    await this.driver.wait(until.elementIsVisible(element), timeoutSeconds * 1000);
                    return true;
                }
                else{
                    return false;
                }
                
            } catch (error) {
                attempts++;
                console.log(`Attempt ${attempts}/${maxAttempts}: Element not visible within ${timeoutSeconds} seconds:`, error.message);
                
                if (attempts >= maxAttempts) {
                    console.log('Max attempts reached. Element not found.');
                    return false;
                }
                
                await this.driver.sleep(sleepvalue);
            }
            console.log('Retrying to locate the element...');
        }
        
        return false;
    }

}
module.exports = { PageBase };