// import {test} from "@playwright/test"

// test("website",async({page})=>{

// await page.goto("https://www.saucedemo.com/");
// await page.getByPlaceholder("Username",{exact:true}).fill("visual_user");
// await page.getByPlaceholder("Password",{exact:true}).fill("secret_sauce");
// await page.getByRole("button",{name:"Login"}).click();
// await page.getByRole("button",{name:"Add to cart"}).nth(2).click();
// await page.getByRole("button",{name:"1 items"}).click();
// await page.getByRole("button",{name:"Remove"}).nth(0).click();
// await page.getByRole("button",{name:"Checkout"}).click();
// await page.getByRole("button",{name:"cancel"}).click();
// await page.getByRole("button",{name:"Checkout"}).click();

// })

// import {test} from "@playwright/test"

// test("website",async({page})=>{

// await page.goto("https://www.saucedemo.com/");
// await page.getByPlaceholder("Username",{exact:true}).type("visual_user");
// await page.getByPlaceholder("Username",{exact:true}).type("problem_user");
// await page.getByPlaceholder("Username",{exact:true}).fill("error_user");
// })



import{test} from "@playwright/test"
test("Websitetaskflow",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    //  await page.getByText("Register here").click();
    // await page.locator('#firstName').fill("mohana");
    // await page.locator('#lastName').fill("Rajendran");
    // await page.getByPlaceholder("email@example.com").fill("mohana@example.com");
    // await page.locator('#userMobile').fill("7358405473");
    // await page.locator('#userPassword').fill("Test23@456");
    // await page.locator('#confirmPassword').fill("Test23@456");
    // await page.getByRole("checkbox").click();
    // await page.getByRole("button",{name:"Register"}).click();
    await page.locator('#userEmail').fill("mohana@example.com");
    await page.getByPlaceholder("enter your passsword").fill("Test23@456");
    await page.getByRole("button",{name:"Login"}).click();
    await page.getByRole("button",{name:"Add to Cart"}).nth(0).click()
    //await page.getByRole("button",{name:"Cart"}).click();
    await page.locator('button[routerlink="/dashboard/cart"]').click();
    await page.getByRole("button",{name:"Buy Now"}).click();
    await page.locator('input[type="text"]').nth(1).fill("2027")
    await page.getByPlaceholder("Select Country").pressSequentially('ind',{delay:100})
    await page.getByText('India',{exact:true}).click();
    await page.locator('input[type="text"]').nth(2).fill("Mohana");
    await page.locator('input[type="text"]').nth(3).fill("rahulshettyacademy");
    await page.getByRole("button",{name:"Apply Coupon"}).click();
    await page.getByText('PLACE ORDER').click();
    await page.getByRole("button",{name:"Click To Download Order Details in CSV"}).click();
    await page.locator('button[class="btn btn-custom"]').nth(3).click();

})

