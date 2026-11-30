import {test,expect} from "@playwright/test"

test("element based wait",async({page})=>{
await page.goto("https://www.amazon.in/");
await page.getByRole("button",{name:"Continue shopping"}).click();
await page.getByPlaceholder("Search Amazon.in",{exact:true}).fill("shoes");

await page.locator(".s-suggestion-container").first().waitFor({timeout:2000,state:"detached"});

await page.waitForSelector(".s-suggestion-container");

let suggestions= await page.locator(".s-suggestion-container").allTextContents();

console.log(suggestions);
})
//output for suggestion-container
// Running 1 test using 1 worker
// [chromium] › tests\explicitwait.spec.ts:3:5 › element based wait
// [
//   'shoes for men sports',
//   'shoes for woman',
//   'shoes for men casual',
//   'shoes for men formal',
//   'shoes rack with door',
//   'shoes for men sports nike',
//   'shoes for men sports puma',
//   'shoes stand for home metal',
//   'shoes for women casual',
//   'shoes rack with door plastic'
// ]
//   1 passed (4.2s)

test("page_based_waits",async({page})=>{

    await page.goto("https://demoapps.qspiders.com/ui?scenario=1");

    await Promise.all([
    page.waitForURL("https://demoapps.qspiders.com/ui/checkbox?sublist=0"),
      page.getByText('Check Box',{exact:true}).click(),
      
      

    ]);


});