import {test,expect} from "@playwright/test"

import fs from "fs"

const jsonPath="DDT/jsondatapr.json";

const loginpract:any =JSON.parse(fs.readFileSync(jsonPath,"utf-8"))

test.describe('Login practice',()=>{

for(const{email,password,validity}of loginpract){
 test(`Login test with email:"${email}" and password: "${password}"`,async({page})=>{
 
 await page.goto('https://practicetestautomation.com/practice-test-login/');    

 //Fill login form

 await page.locator('#username').fill(email);
 await page.locator('#password').fill(password);
 await page.locator('#submit').click();

 if(validity.toLowerCase() ==='valid') {
 
 // Assert logout link is visible -indicates successful login
 
 const logouttext= page.getByText("Log out",{exact:true});
 
 await expect(logouttext).toBeVisible({timeout :5000});
 
 }else{

//Assert error message is visible 
 
     const errorMessage= page.locator('#error');
 
     await expect(errorMessage).toBeVisible({timeout:5000});
 
     //Assert user is still on the login page
 
     await expect(page).toHaveURL('https://practicetestautomation.com/practice-test-login/');


 }

 });

 }

});