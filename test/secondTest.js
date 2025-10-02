const {PageBase} = require('../src/pageBase');
const {GmailLogin} = require('../src/pageObject/gmailLogin');
const credentials = require('../resources/gmailCredential.json');
const {GmailDashboard} = require('../src/pageObject/gmailDashboard');
const emailData = require('../resources/gmailComposeMessage.json');

async function PostiveScenario() {
    // Happy Path Contains 6 Positive Scenarios, Login valid, Open first email, random email clicking, Compose Message 3x, check sent message, sign out.
    // Parameterized Login
    // Valid login
    // Navigate 1st email
    // click Existing email (randomized)
    // Compose 3 email and will send to recepient. (with validation in sent message)
    // Parameterized with Config (json)
    // Logout
    // Store data in Json file

    const gmailLoginPage = new GmailLogin();
    const gmailDashboard = new GmailDashboard();

    await gmailLoginPage.openBrowser('chrome', 'http://mail.google.com/');
    await gmailLoginPage.loginToGmail(credentials.username, credentials.password);
 

    await gmailDashboard.openFirstEmail();
    await gmailDashboard.openRandomEmail();
    
    await gmailDashboard.composeEmail(emailData.recipient[0], emailData.subject[0], emailData.body[0]);

    await gmailDashboard.composeEmail(emailData.recipient[1], emailData.subject[1], emailData.body[1]);

    await gmailDashboard.composeEmail(emailData.recipient[2], emailData.subject[2], emailData.body[2]);

    await gmailDashboard.checkSentMessage();

    await gmailDashboard.signOutGmail(credentials.username);

    await gmailDashboard.driver.quit();

}

async function NegativeScenarioLoginWithInvalidCredentials(){
    const gmailLoginPage = new GmailLogin();
    await gmailLoginPage.openBrowser('chrome', 'http://mail.google.com/');
    await gmailLoginPage.loginToGmail(credentials.negativeEmail, credentials.negativePassword);
}

async function NegativeScenarioLoginWithInvalidCredentials2(){
        const gmailLoginPage = new GmailLogin();
    await gmailLoginPage.openBrowser('chrome', 'http://mail.google.com/');
    await gmailLoginPage.loginToGmail(credentials.username, credentials.negativePassword);
}

async function NegativeScenarioSendingEmailWithoutRecipient(){
     const gmailLoginPage = new GmailLogin();
    const gmailDashboard = new GmailDashboard();

    await gmailLoginPage.openBrowser('chrome', 'http://mail.google.com/');
    await gmailLoginPage.loginToGmail(credentials.username, credentials.password);

    await gmailDashboard.composeEmail('', emailData.subject[0], emailData.body[0]);

}
// PostiveScenario();
// NegativeScenarioLoginWithInvalidCredentials();
// NegativeScenarioLoginWithInvalidCredentials2();
NegativeScenarioSendingEmailWithoutRecipient();