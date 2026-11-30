// import {test} from "@playwright/test"

// test("Task browser",async({browser})=>{
// const context1=await browser.newContext();
//     const page1=await context1.newPage();
//     await page1.goto("https://www.google.com");

//     const context2=await browser.newContext();
//     const page2=await context2.newPage();
//     await page2.goto("https://www.amazon.in/");    

//     const context3=await browser.newContext();
//     const page3=await context3.newPage();
//     await page3.goto("https://www.flipkart.com/");
// });


// import{test} from "@playwright/test"
// test("Xpath",async({page})=>{
//     await page.goto("https://eventhub.rahulshettyacademy.com/login");
//     await page.locator('//a[.="Register"]').click();
//     await page.locator('//input[@id="register-email"]').fill("xyz31795@gmail.com");
//     await page.locator('//input[@id="register-password"]').fill("Priya@123");
//     await page.locator('//input[@placeholder="Repeat your password"]').fill("Priya@123");
//     await page.locator('//button[text( )="Create Account"]').click();
//     await page.locator('//a[contains(text(),"Sign in")]').click();
//     await page.locator('//input[@id="email"]').fill("xyz31795@gmail.com");
//     await page.locator('//input[@id="password"]').fill("Priya@123");
//     await page.locator('//button[.="Sign In"]').click();
//     await page.locator('//a[@href="/events/285"]').first().click();
//     await page.locator('//input[@id="customerName"]').fill("xyz");
//     await page.locator('//input[@id="customer-email"]').fill("xyz31795@gmail.com");
//     await page.locator('//input[@id="phone"]').fill("914353455454");
//     await page.locator('//button[text()="Confirm Booking"]').click();
//     await page.locator('//button[.="View My Bookings"]').click();
// });

// import{test} from "@playwright/test"
// test("getbymethods",async({page})=>{
//     await page.goto("https://eventhub.rahulshettyacademy.com/login");
//     // await page.getByText("Register",{exact:true}).click();
//     // await page.getByPlaceholder("you@email.com",{exact:true}).fill("abc1234@gmail.com");
//     // await page.getByPlaceholder("Min 8 chars, uppercase, number & symbol",{exact:true}).fill("Abcde@123");
//     // await page.getByPlaceholder("Repeat your password",{exact:true}).fill("Abcde@123");
//     // await page.getByText("Create Account").click();
//     // await page.getByText("Sign in",{exact:true}).click();
//     await page.getByLabel('Email',{exact:true}).fill("abc1234@gmail.com");
//     await page.getByPlaceholder('••••••').fill("Abcde@123");
//     await page.getByRole("button",{name:"Sign In"}).click();
//     await page.getByTestId("nav-events").click();
//     await page.getByTestId("book-now-btn").nth(1).click();
//     await page.getByRole("button",{name:"+"}).click();
//     await page.getByPlaceholder("Your full name",{exact:true}).fill("Mohanapriya");
//     await page.getByPlaceholder("you@email.com",{exact:true}).fill("abc1234@gmail.com");
//     await page.getByPlaceholder("+91 98765 43210",{exact:true}).fill("917358405473");
//     await page.getByRole("button",{name:"Confirm Booking"}).click();
//     await page.getByRole("button",{name:"View My Bookings"}).click();
//     await page.getByRole("button",{name:"Cancel Booking"}).nth(0).click();
//     await page.getByRole("button",{name:"Yes, cancel it"}).click();
//     await page.getByRole("button",{name:"Logout"}).click();

// });

// import{test} from "@playwright/test"
// test("getbymethods",async({page})=>{
//     await page.goto("https://eventhub.rahulshettyacademy.com/login");
//     // await page.getByText("Register",{exact:true}).click();
//     // await page.getByPlaceholder("you@email.com",{exact:true}).fill("abc1234@gmail.com");
//     // await page.getByPlaceholder("Min 8 chars, uppercase, number & symbol",{exact:true}).fill("Abcde@123");
//     // await page.getByPlaceholder("Repeat your password",{exact:true}).fill("Abcde@123");
//     // await page.getByText("Create Account").click();
//     // await page.getByText("Sign in",{exact:true}).click();
//     await page.getByLabel('Email',{exact:true}).fill("abc1234@gmail.com");
//     await page.getByPlaceholder('••••••').fill("Abcde@123");
//     await page.getByRole("button",{name:"Sign In"}).click();
//     // await page.locator("//div/a").allTextContents();
//     // const a=await page.locator("//div/a").allTextContents();
//     // console.log(a);
//     // await page.locator("//div").allInnerTexts();
//     // const b=await page.locator("//div").allInnerTexts();
//     // console.log(b);
//     await page.locator("//div").all();
//     const c=await page.locator("//div").all()
//     console.log(c);

// })

    //Assertion

    import {test,expect} from "@playwright/test"
    test("auto_retrying_assertion",async({page})=>{
        await page.goto("https://eventhub.rahulshettyacademy.com/login");
//    await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/login"); 

     //await expect(page).toHaveTitle("EventHub — Discover & Book Events");     
    
    //  await expect(page.getByPlaceholder("you@email.com",{exact:true})).toBeVisible();

    //await page.getByPlaceholder("you@email.com",{exact:true}).inputValue("user@gmail.com");

     //await expect(page.getByPlaceholder("you@email.com",{exact:true})).toHaveValue("user");

    //await expect(page.locator('//button[@id="login-btn"]')).toContainText("Sign In");
  

   //await expect(page.locator('//button[@id="login-btn"]')).toHaveText("Sign In")

// await page.screenshot({path:"screenshots/SS3.png"});
//await page.getByPlaceholder("you@email.com",{exact:true}).fill("user432@gmail.com");

// await expect(page).toHaveScreenshot("screenshots/SS2.png")

    })