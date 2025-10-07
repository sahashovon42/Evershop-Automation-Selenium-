import { By, Key, Builder, Browser } from "selenium-webdriver";
import { expect } from "chai";

//const selectedProduc = "Nike air presto by you";
const searchProduct = ["Nike","Nike air","Nike react"];
//const size = ["M","L"];
//const color = ["Black","Green","White"];
const number = ["1","2","3","4","5","6","7","8","9","10"];

function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min) + min);
}

async function evershop(){
    const driver = await new Builder().forBrowser(Browser.CHROME).build();
    await driver.manage().window().maximize();
    await driver.get("https://demo.evershop.io/");
    

    //Search Button//
    await driver.findElement(By.xpath("//a[@class='search-icon']")).click();
    await driver.sleep(2000);

    //Search//
    //await driver.findElement(By.xpath("//input[@placeholder='Search']")).sendKeys("Nike");
    //await driver.sleep(1000);
    //await driver.findElement(By.xpath("//input[@placeholder='Search']")).sendKeys(Key.ENTER);
    //await driver.sleep(1000);

    //search dynamic//
    const selectetName = getRandomNumber(0,2);
    await driver.findElement(By.xpath("//input[@placeholder='Search']")).sendKeys(`${searchProduct[selectetName]}`);//search a product//
    await driver.findElement(By.xpath("//input[@placeholder='Search']")).sendKeys(Key.ENTER);
    await driver.sleep(1000);



    //Select A Product//
    const productData = await driver.findElements(By.xpath("//div[contains(@class,'grid grid-cols-2 md:grid-cols-4 gap-8')]/div[contains(@class,'listing')]/div[contains(@class,'')]/a[contains(@href,'nike')]/span"));
    const maxProduct = (productData.length - 1);
    const selectedProduct = getRandomNumber(0,maxProduct);

    await productData[selectedProduct].click();
    //await driver.findElement(By.xpath("//a[contains(@href, '/women/nike-air-presto-by-you-138')]")).click();
    await driver.sleep(2000);


    //Size//
    const sizeData = await driver.findElements(By.xpath("//div[contains(@class,'variant')]/div[1]/ul/li"));
    const maxSize = (sizeData.length - 1);
    const selectedSize = getRandomNumber(0,maxSize);
    await driver.sleep(2000);

    await sizeData[selectedSize].click();
    await driver.sleep(2000);

    //for reload the page use "executeScript"//
    //await driver.executeScript("history.go(0)");


    //Color//
    const colorData = await driver.findElements(By.xpath("//div[contains(@class,'variant')]/div[2]/ul/li"));
    const maxColor = (colorData.length - 1);
    const selectedColor = getRandomNumber(0,maxColor);

    await colorData[selectedColor].click();
    await driver.sleep(2000);


    //quantity//
    await driver.findElement(By.name("qty")).clear(); //clear the default value//
    await driver.sleep(3000);
    const selectetNumber = getRandomNumber(0,9);
    await driver.findElement(By.name("qty")).sendKeys(`${number[selectetNumber]}`);//enter qty//
    await driver.sleep(1000);


    //enter add to cart//
    await driver.findElement(By.xpath("//button/span[contains(text(), 'ADD TO CART')]")).click();

    await driver.sleep(3000);
    //click view cart//
    await driver.findElement(By.xpath("//a[contains(text(), 'VIEW CART')]")).click();

    await driver.sleep(1000);
    //Checkout//
    await driver.findElement(By.xpath("//span[contains(text(), 'CHECKOUT')]")).click();
    await driver.sleep(1000);

    //check Run Test//
    // const actual_Product = await driver.findElement(By.xpath("//a[contains(@href,'nike-air')]")).getText();
    // expect(selectedProduc).to.eql(actual_Product);
    await driver.quit();
}
evershop();