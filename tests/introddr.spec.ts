import {test,expect} from "@playwright/test"

//test data

const  searchItem:string[] =['laptop','Gift card','smartphone','monitor']

//! using for of loop

// for(const item of searchItem){

// test(`search test for ${item}`,async({page})=>{

// await page.goto("https://demowebshop.tricentis.com/");

// await page.locator("#small-searchterms").first().fill(item);
// await page.locator('//input[@value="Search"]').click();



// })
// }

//!using forEach function
test.describe("searching item",()=>{
searchItem.forEach((item)=>{

test(`search test for ${item}`,async({page})=>{

await page.goto("https://demowebshop.tricentis.com/");

await page.locator("#small-searchterms").fill(item);
await page.locator('//input[@value="Search"]').click();

})    

})
});

