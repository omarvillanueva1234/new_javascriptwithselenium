const { Builder } = require('selenium-webdriver');

class DriverManager {
    constructor() {
        this.driver = null;
    }

    async openBrowser(browser, url) {
        if (!this.driver) {
            this.driver = await new Builder().forBrowser(browser).build();
            await this.driver.manage().window().maximize();
            await this.driver.manage().setTimeouts({ implicit: 50000 });
        }
        await this.driver.get(url);
        return this.driver;
    }

    getDriver() {
        return this.driver;
    }

    async quit() {
        if (this.driver) {
            await this.driver.quit();
            this.driver = null;
        }
    }
}

module.exports = new DriverManager();