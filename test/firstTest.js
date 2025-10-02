const{Builder, By, until} = require('selenium-webdriver');
const assert = require('assert');


async function openBrowser(browser, url){
    let driver = await new Builder().forBrowser(browser).build();
    driver.manage().window().maximize();
    driver.manage().setTimeouts( { implicit: 50000 } );
    await driver.get(url);

    await driver.wait(until.elementLocated(By.css("input#identifierId")), 50000);
    await driver.findElement(By.css("input#identifierId")).sendKeys("tstgmlml@gmail.com");

    await driver.findElement(By.xpath("//span[contains(text(),'Next')]")).click();

    await driver.wait(until.elementLocated(By.xpath("//input[@type='password']")), 50000);

    await driver.wait(until.stalenessOf(driver.findElement(By.xpath("//input[@type='password']"))), 50000);
    await driver.findElement(By.xpath("//input[@type='password']")).sendKeys("!P@ssw0rd01");
    await driver.findElement(By.xpath("//span[contains(text(),'Next')]")).click();

    await driver.findElement(By.xpath("//div[@class='UI']//table/tbody/tr[1]")).click();

    let emoji = await driver.wait(until.elementLocated(By.xpath("//button[@aria-label='Add reaction']")), 50000).isDisplayed();

    assert.strictEqual(emoji, true);

    await driver.findElement(By.xpath("//div[@title='Back to Inbox']")).click();

    let numOfEmail = (await driver.findElements(By.xpath("//div[@class='UI']//table/tbody/tr"))).length;

    let randomIndex = Math.floor(Math.random() * numOfEmail) + 1;

    await driver.findElement(By.xpath(`//div[@class='UI']//table/tbody/tr[${randomIndex}]`)).click();

    await driver.findElement(By.xpath
        ("//h1[@class='qp']/header/div[2]/div[3]/div[@class='gb_Ad']//a[contains(@aria-label, 'tstgmlml@gmail.com')]")).click();


    const iframe = await driver.wait(
    until.elementLocated(By.xpath("//div[@aria-hidden='false']//iframe[@role='presentation']")),
    10000
    );
    await driver.switchTo().frame(iframe);

    await driver.wait(until.elementLocated(By.xpath("//div[contains(text(),'Sign out')]")), 50000);
    await driver.findElement(By.xpath("//div[contains(text(),'Sign out')]")).click();

    await driver.switchTo().defaultContent();

    assert.strictEqual(await driver.findElement(By.xpath("//div[contains(text(),'Signed out')]")).isDisplayed(), true);


}

openBrowser('chrome', 'http://mail.google.com/');