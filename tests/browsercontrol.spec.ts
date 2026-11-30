import {test,chromium} from "@playwright/test"

test("browser control",async()=>{
    const browser=await chromium.launch();
    const context =await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://www.google.com");

    const viewportSize=await page.viewportSize();
    console.log(viewportSize);

    // await page.setViewportSize({width:400,height:600});

    // const viewportSize1=await page.viewportSize();
    // console.log(viewportSize1);
    console.log(await page.title());
    console.log(await page.url());
    console.log(await context.cookies());

    await page.screenshot({path:"screenshots/p1.png"});

    await page.close();
    await context.close();
    await browser.close();
}); 