import{test} from "@playwright/test"

test("getBymethods",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/login");
    