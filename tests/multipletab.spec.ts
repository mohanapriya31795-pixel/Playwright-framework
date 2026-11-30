import{expect, test} from "@playwright/test"

test("multi-tab",async({browser})=>{


let context=await browser.newContext();
  let page =await context.newPage();   
  
//await page.goto("https://www.flipkart.com/");

await page.goto("https://www.flipkart.com/search?q=shoes&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=on&as=off");

await page.getByRole('link').filter({hasText: /^$/ }).nth(1).click();

//await page.getByText("Add to cart",{exact:true}).click()

let [page1]= await Promise.all([
page.waitForEvent("popup"),
page.getByText("Add to cart",{exact:true}).click()

])

// let page2= await context.newPage();

// await page.goto("https://www.amazon.in/");

})


test("Handle new tab",async({page})=>{

  await page.goto("https://demoqa.com/browser-windows")

const page2promise=page.waitForEvent("popup")

await page.getByRole("button",{name:"New Tab"}).click();

let page2=await page2promise;
//page==1st tab/page(demoQA browser window page)
//page2 ==newly open tab/page

await expect(page2.locator('#sampleHeading')).toHaveText("This is a sample page")

console.log("new tab heading:",await page2.locator('#sampleHeading').innerText());

})
//output  new tab heading: This is a sample page

test("Handle new windows",async({page})=>{

  await page.goto("https://demoqa.com/browser-windows");
  const newWindows= page.waitForEvent("popup");
  await page.getByText("New Window",{exact:true}).click();

  const page2 =await newWindows;

  console.log(await page2.locator("#sampleHeading").innerText());

await expect(await page2.locator("#sampleHeading")).toHaveText("This is a sample page");
//output This is a sample page

})

test.only("Flipkard example", async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://www.flipkart.com/");

    await page.locator('(//input[@class="nw1UBF v1zwn26"])[1]').fill("shoes");

    await page.locator('//button[@class="XFwMiH" and @type="submit"]/*[name()="svg"]').click();

    const newTab = page.waitForEvent("popup");

    await page.locator('(//img[@class="MZeksS"])[1]').click();

    const page2 = await newTab;

    await page2.locator('(//div[@class="v1zwn21n v1zwn26 _1psv1zeb9 _1psv1ze0 _1psv1ze90 _1psv1ze6r _1psv1zel0 _1psv1zeir"])[1]').click();

});


//https://ui.vision/demo/webtest/frames/