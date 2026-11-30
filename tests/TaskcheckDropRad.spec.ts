import {test} from "@playwright/test"

test("Submit form",async({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/");

await page.locator('#name').fill("Mohanapriya");

await page.locator('#email').fill("mohanapriya31795@gmail.com");

await page.getByPlaceholder("Enter Phone",{exact:true}).fill("7358405473");

await page.locator('#textarea').fill("18,MGR Street,Mahatma Gandhi Nagar,Taramani");

await page.locator('#female').check();

await page.locator('#sunday').check();

await page.locator('#monday').check();

await page.locator('#tuesday').check();

await page.locator('#wednesday').check();
await page.locator('#thursday').check();


await page.locator('#friday').check();
await page.locator('#saturday').check();

await page.locator('#country').selectOption({value:"india"});

await page.locator('#colors').selectOption({value:"red"});

await page.locator('#animals').selectOption({value:"lion"});

await page.locator('#datepicker').fill("10/29/2026");

await page.keyboard.press("Tab");

await page.locator('#txtDate').click();

await page.locator('.ui-datepicker-month').selectOption('11');
await page.locator('.ui-datepicker-year').selectOption('2027');
await page.locator('#ui-datepicker-div a[data-date="31"]').click();
await page.keyboard.press("Tab");
await page.locator('#start-date').click();
await page.locator('#start-date').fill("2026-11-29");
await page.locator('#end-date').click();
await page.locator('#end-date').fill("2026-11-30");
await page.getByRole("button",{name:"Submit"}).first().click();


})