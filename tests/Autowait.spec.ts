import {test} from "@playwright/test"
test.use({actionTimeout:20000})

test("Autowait",async({page})=>{
    //await page.setDefaultTimeout(10000);
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await page.getByLabel("User",{exact:true}).fill("student",{timeout:3000})
    await page.getByLabel("Password",{exact:true}).fill("Password123");
    await page.getByRole("button",{name:"Submit"}).click()
    
})

test("Autowait2",async({page})=>{
    //await page.setDefaultTimeout(30000);
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await page.getByLabel("User",{exact:true}).fill("student")
    await page.getByLabel("Password",{exact:true}).fill("Password123");
    await page.getByRole("button",{name:"Submit"}).click()
    
})