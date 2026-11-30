import {test} from "@playwright/test"

test("keyboard actions",async({page})=>{

await page.goto("https://demoapps.qspiders.com/ui?scenario=1");

await page.getByPlaceholder("Enter your name",{exact:true}).click();

await page.keyboard.type("demo123");
//! type() is used to fill the text in human format if the element is focused

await page.keyboard.insertText("demo09875e");
//! insertText() is used to fill the text in the focused element in one go

await page.keyboard.press("Control+A")//selection all text

await page.keyboard.press("Control+C");

await page.keyboard.press("Tab");
//!press() is used to press the keyboard key[combination  of the kyes]

await page.keyboard.press("Control+V");//paste the copied text

//!down() --press the keyboard key but not release it

await page.keyboard.down("Tab");

//!up() --> is used to release the currently pressed button

await page.keyboard.up("Tab");

})