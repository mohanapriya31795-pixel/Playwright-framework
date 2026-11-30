// import {test,expect} from "@playwright/test"
// test.skip("auto_retrying_assertion",async({page})=>{
//     await page.goto("https://demoapps.qspiders.com/ui?scenario=1")

//     await expect(page).toHaveURL("https://demoapps.qspiders.com/ui?scenario=1");
//     //!only exact match-->not partial match

//     await expect(page).toHaveTitle("DemoApps | Qspiders | Text Box");
//     //!only exact title-->not partial title
   

//     await expect(page.getByPlaceholder("Enter your name",{exact:true})).toBeVisible();

//     ! it will check whether the element is visible or not    
//      inside inspect use locator of the element

//     await page.getByPlaceholder("Enter your name",{exact:true}).fill("user");

//     await (page.getByPlaceholder("Enter your name",{exact:true})).toHaveTitle();

//     ! if you want to print the value which is present in the input field use -->inputvalue()
//     !if you want to validate the value which is present in the input field use-->tohaveValue()

//     await page.getByPlaceholder("Enter your name",{exact:true}).inputValue("user");

//     await expect(page.getByPlaceholder("Enter your name",{exact:true})).toHaveValue("user");

//     await expect(page.locator('//button[text()="Register"]')).toContainText("Register")
//    ! it checks for the partial/substring
//    ? visible text

//    await expect(page.locator('//button[text()="Register"]')).toHaveText("Regist")
// ! it will checks for exact text/string
// await page.screenshot({path:"screenshots/SS1.png"});
// await page.getByPlaceholder("Enter your name",{exact:true}).fill("user");

// await expect(page).toHaveScreenshot("screenshots/SS1.png")

// await expect(page.locator('//button[text()="Register"]')).toBeVisible({timeout:10000});

// await expect(page.locator('//button[text()="Submit"]')).not.toBeVisible();

//  let title=await page.title();
// let url=await page.url()
// await expect.soft(url).toContain("https://demoapps.qspiders.com/ui?scenario=1")

// })
// import {test,expect} from "@playwright/test"
// test("non retrying assertion",async({page})=>{
//   await page.goto("https://demoapps.qspiders.com/ui?scenario=1")  

// let text=await page.locator('//button[text()="Register"]').textContent()
// await expect(text).toBe("Register");

//  let title=await page.title();

// let link=await page.url()
// await expect.soft(link).toMatch(/scenario=1/);
// await expect.soft(link).toContain("https://demoapps.qspiders.com/ui?scenario=31")

//let status="hii";
//let status=[];
//pass await expect(status).toBeTruthy;
// await expect().toEqual

// })
import {test,expect} from "@playwright/test"
test.only("asymmetric assertion",async({page})=>{

  await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
  let text = await page.locator('//button').textContent();

  //await page.locator('//button').textContent;//!Register
  //pass expect(text).toEqual(expect.stringContaining("Regis"))
  //!used to check whether a string contains a specified substring
  //fail expect(text).toEqual("Regis")
   //expect(text).toEqual(expect.stringContaining("Regis"))
   //!used to check whether a string contains a specified substring 

//expect(text).toEqual(expect.stringMatching(/Register/))
//!used to check whether a string contains a specified substring or regular

// const products=["laptop","mobile","keyboard","mouse"]
// expect(products).toEqual(expect.arrayContaining(["laptop","mouse"]))
//!checks whether an array contains the specified elements

// const user={
//   name:"john",
//   age:25,
//   city:"bangalore" 
// }
// expect(user).toEqual(expect.objectContaining({
// name:"john",
//   age:25,


// }))
//! check whether an object contains the specified properties

//!expect.anything()
//? matches any value expect null and undefined

let a=true;
expect(a).toEqual(expect.anything())

const user1={
  name:"john",
  age:25,

}

expect(user1).toEqual({
  name:expect.anything(),
  age:expect.anything()

})

//!expect.any()

//?matches any value of a specified datatype

expect(user1).toEqual({
  name:expect.any(String),
  age:expect.any(Number)

})

let stud=true
expect(stud).toEqual(expect.any(Boolean))
})

test("poll assertion",async({page}=>{
  await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
  await expect.poll(async()=>{
    return await page.title()
  }).toContain("Demo")
})

test("custom expect assertion",async({page})=>{
await page.goto('https://demoapps.qspiders.com/ui?scenario=1')
await expect.poll(async()=>{

return await page.title()
},"poll assertion").toContain("435465433")


})