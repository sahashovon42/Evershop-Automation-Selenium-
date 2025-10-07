import { By, Key, Builder, Browser } from "selenium-webdriver";

async function testRun(){
    const driver = await new Builder().forBrowser(Browser.CHROME).build();
    await driver.manage().window().maximize();
    await driver.get("https://demo.evershop.io/");
    
    //using classname// class name should be unique//
    //await driver.findElement(By.className("search-icon")).click();
    //Using xpath//
    await driver.findElement(By.xpath("//a[@class='search-icon']")).click();
    //for waiting after an action//
    //await driver.sleep(2000);

    // we use xpath here, because another products class name are same//
    await driver.findElement(By.xpath("//input[@placeholder='Search']")).sendKeys("Nike Air");
    //await driver.sleep(2000);
    await driver.findElement(By.xpath("//input[@placeholder='Search']")).sendKeys(Key.ENTER);
    //await driver.sleep(2000);
    await driver.findElement(By.xpath("(//a[contains(@href, 'nike-air-zoom-pegasus-35-146')])[1]")).click();
    await driver.sleep(2000);

    await driver.quit();
}
testRun();