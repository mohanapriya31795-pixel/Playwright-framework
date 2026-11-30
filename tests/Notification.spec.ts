import{test,expect} from "@playwright/test"

test("Notify",async({browser})=>{
let context= await browser.newContext({permissions:["notifications","camera"]});

let page= await context.newPage()

await page.goto("https://demoapps.qspiders.com/ui/browserNot?sublist=0")

await page.getByRole("button",{name:"Notification"}).click()

await page.waitForTimeout(3000);

//validation of permission status -----
let result=await page.evaluate(()=>{


    return Notification.requestPermission()//output:default denied before giving permission to context browser
})
console.log(result);

//revoke all permissions -->
await context.clearPermissions()   
let result1 =await page.evaluate(()=>{


    return Notification.requestPermission()
})
console.log(result1);//granted  denied

})
//if want to change in whole project need to update in config.ts and need not to update in new context  permission
//use:
//{permissions:["notifications","camera","microphone"]}