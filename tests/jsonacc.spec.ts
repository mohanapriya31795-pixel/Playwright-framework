import {test,expect} from "@playwright/test"

import fs from "fs"

const jsonPath="DDT/jsondata.json";

const logindata:any =JSON.parse(fs.readFileSync(jsonPath,"utf-8"))//parse will convert json to javascript/typescript

 test.describe('Login data driven test',()=>{
 for(const{email,password,validity}of logindata){
 test(`Login test with email:"${email}" and password: "${password}"`,async({page})=>{
 
 await page.goto('https://demowebshop.tricentis.com/login');
 
 //Fill login form
 
 await page.locator('#Email').fill(email);
 await page.locator('#Password').fill(password);
 await page.locator('input[value="Log in"]').click();   
 
 if(validity.toLowerCase() ==='valid') {
 
 // Assert logout link is visible -indicates successful login
 
 const logoutlink= page.locator('a[href="/logout"]');
 
 await expect(logoutlink).toBeVisible({timeout :5000});
 
 }else{
 
     //Assert error message is visible 
 
     const errorMessage= page.locator('.validation-summary-errors');
 
     await expect(errorMessage).toBeVisible({timeout:5000});
 
     //Assert user is still on the login page
 
     await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
 }       

});

 }

}); 