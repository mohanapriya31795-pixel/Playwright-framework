
//POM using Properties

//Step 2: Create the Spec file

// import {test} from "@playwright/test";

// import Login from "../DDT/pageobjectmodel/loginpage.page";


// test("POM login",async({page})=>{

// //creating object of POM class

// let Loginpage= new Login(page);

// await page.goto("https://practicetestautomation.com/practice-test-login/");

// await Loginpage.txtusername.fill("student");

// await Loginpage.textpassword.fill("Password123");

// await Loginpage.btnSubmit.click()

// });


//POM using Methods

// import { test } from "@playwright/test";
// import Login from "../DDT/pageobjectmodel/loginpage.page";
// test("Login Test", async ({ page }) => {
// let LoginPage = new Login(page);
// await LoginPage.loginMethod(
// "https://practicetestautomation.com/practice-test-login/",
// "student",
// "Password123"
// );
// });


//POM+Method+DDT


// import { test } from "@playwright/test";
// import Login from "../DDT/pageobjectmodel/loginpage.page";
// import data from "../DDT/jsoninvalid.json";

// //valid data
// test("Login Test", async ({ page }) => {
// for (let testdata of data.valid) {
// let LoginPage = new Login(page);
// await LoginPage.loginMethod(
// testdata.url,
// testdata.username,
// testdata.password
// );
// }
// });
// //invalid data
// test("Pom-method+DDT",async({page})=>{

//  for(let testdata of data.invalid)   {

// let LoginPage=new Login(page);

// await LoginPage.loginMethod(testdata.url,testdata.username,testdata.password);

//  }

// });

// POM +DDT using Properties
import { test } from "@playwright/test";
import Login from "../DDT/pageobjectmodel/loginpage.page";
import data from "../DDT/jsoninvalid.json";
test("Login Test", async ({ page }) => {
let LoginPage = new Login(page);
for (let testdata of data.valid) {
let url = testdata.url;
let username = testdata.username;
let password = testdata.password;
await page.goto(url);
await LoginPage.txtusername.fill(username);
await LoginPage.txtpassword.fill(password);
await LoginPage.btnSubmit.click();
}
});














//other way

// test.only("Pom method",async({page})=>{

// let LoginPage=new Login(page);

// await LoginPage.loginMethod("https://practicetestautomation.com/practice-test-login/","student","Password123");





// })


// test("Pom-method+DDT",async({page})=>{

//  for(let testdata of data.valid)   {

// let LoginPage=new Login(page);

// await LoginPage.loginMethod(testdata.url,testdata.username,testdata.password);

//  }

// })

// test.only("pom+DDT login",async({page})=>{

// //creating object of pom class

// let LoginPage=new Login(page);

// for(let testdata of data.valid){
// let url= testdata.url;
// let username=testdata.username;
// let password=testdata.password;


// await page.goto(url);
// await LoginPage.txtusername.fill(username);
// await LoginPage.textpassword.fill(password);
// await LoginPage.btnSubmit.click();




// }


// });



// 
