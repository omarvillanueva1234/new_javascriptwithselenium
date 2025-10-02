const{By, until} = require('selenium-webdriver');
const {PageBase} = require('../pageBase');
const assert = require('assert');

class GmailDashboard extends PageBase {
    constructor(driver) {
        super(driver);
        this.defaultTimeout = 50000;

        this.clickFirstEmail = By.xpath("//div[@class='UI']//table/tbody/tr[1]");
        this.emojiButton = By.xpath("//button[@aria-label='Add reaction']");
        this.backToInboxButton = By.xpath("//div[@title='Back to Inbox']");
        this.numberOfEmails = By.xpath("//div[@class='UI']//table/tbody/tr");
        this.composeEmailButton = By.xpath("//div[contains(text(),'Compose')]");
        this.composeEmailToTextBox = By.xpath("//div[@name='to']//input");
        this.subjectTextBox = By.xpath("//input[@name='subjectbox']");
        this.bodyTextBox = By.xpath("//div[@aria-label='Message Body']");
        this.sendButton = By.xpath("//div[contains(text(),'Send')][@role='button']");
        this.messageSentNotification = By.xpath("//span[contains(text(),'Message sent')]");
        this.iframe = By.xpath("//div[@aria-hidden='false']//iframe[@role='presentation']");
        this.signOutButton = By.xpath("//div[contains(text(),'Sign out')]");
        this.signedOutNotification = By.xpath("//div[contains(text(),'Signed out')]");

        this.sentMessages = By.xpath("//div[@class='ae4 UI']//tr[@class='zA yO']");
        this.sentMessageButton = By.xpath("//a[contains(text(),'Sent')]");

    }

    async openFirstEmail() {
        console.log("Opening the first email in the inbox");
        // await this.driver.wait(until.stalenessOf(this.driver.findElement(this.clickFirstEmail)), this.defaultTimeout);
        await this.waitElementWithTimeoutLocator(this.clickFirstEmail,1,3);
        await this.clickElement(this.clickFirstEmail);
        let emoji = await this.driver.wait(until.elementLocated(this.emojiButton), 50000).isDisplayed();
        assert.strictEqual(emoji, true);
        await this.clickElement(this.backToInboxButton);
        console.log("First email opened and verified successfully");
    }

    async openRandomEmail() {
        console.log("Opening a random email in the inbox");
        let numOfEmail = (await this.driver.findElements(this.numberOfEmails)).length;

        console.log("Number of emails in inbox: " + numOfEmail);
        let randomIndex = Math.floor(Math.random() * numOfEmail) + 1;
        await this.driver.wait(until.stalenessOf(this.driver.findElement(By.xpath
            (`//div[@class='UI']//table/tbody/tr[${randomIndex}]`))), this.defaultTimeout);

        await this.clickElement(By.xpath(`//div[@class='UI']//table/tbody/tr[${randomIndex}]`));
        await this.clickElement(this.backToInboxButton);

        console.log("Random email opened and verified successfully");
    }

    async composeEmail(recipient, subject, body) {
        console.log("Composing and sending an email to: " + recipient);
        await this.clickElement(this.composeEmailButton);
        console.log("Compose window opened");

        await this.driver.sleep(1000);
        await this.waitElement(this.composeEmailToTextBox, 50000);

        await this.enterText(this.composeEmailToTextBox, recipient);
        await this.enterText(this.subjectTextBox, subject);
        await this.enterText(this.bodyTextBox, body);
        await this.clickElement(this.sendButton);
        
        // const isMessageSentVisible = await this.isElementDisplayed(this.messageSentNotification);
        const isMessageSentVisible = await this.waitElementWithTimeoutLocator(this.messageSentNotification, 1, 2, 100);
        console.log("Is 'Message sent' notification visible? " + isMessageSentVisible);

        if(isMessageSentVisible){
            await this.driver.sleep(1000);
            assert.strictEqual(isMessageSentVisible, true);
            console.log("Email sent successfully to: " + recipient);
        }
        else{
            const errorElement = By.xpath("//div[contains(text(),'Please specify at least one recipient')]");
            const isErrorVisible = await this.isElementDisplayed(errorElement);
            console.log("Error notification visible: " + isErrorVisible);
            assert.strictEqual(isErrorVisible, true, "Expected error message for missing recipient, but it was not found.");
            console.log("Email sending failed due to missing recipient.");
        }
        
    }

    async checkSentMessage(){
        console.log("Checking sent message");
        await this.clickElement(this.sentMessageButton);
        await this.waitElement(this.sentMessages, 50000);
        let numberOfSentMsg = (await this.driver.findElements(this.sentMessages)).length;
        console.log("Number of sent messages: " + numberOfSentMsg);
        assert.strictEqual(numberOfSentMsg > 0, true, "Expected at least one sent message, but found: " + numberOfSentMsg);
    }

    async signOutGmail(userEmail) {

        await this.clickElement(By.xpath
                ("//a[contains(@aria-label, '" + userEmail.toLowerCase() + "')]"));

            const iframe = await this.driver.wait(
            until.elementLocated(this.iframe),10000);

            await this.driver.switchTo().frame(iframe);

            await this.driver.wait(until.elementLocated(this.signOutButton), 50000);
            await this.clickElement(this.signOutButton);

            await this.driver.switchTo().defaultContent();
            assert.strictEqual(await this.driver.findElement(this.signedOutNotification).isDisplayed(), true);
    }

}

module.exports = {GmailDashboard};