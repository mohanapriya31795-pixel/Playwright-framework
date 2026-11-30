import{test} from "@playwright/test"

test("hover",async({page})=>{

    await page.goto("https://tutorialsninja.com/demo/");

    await page.getByRole("link",{name:"Desktops"}).hover();


});
//!hover-> it will hover the cursor on the specified element

//?down ->it is used to press the mouse button

//?-> it is used to release the mouse button

