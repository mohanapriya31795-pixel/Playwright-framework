import {test} from "@playwright/test"

test("standarddropdown",async({page})=>{


   await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0");
   await page.locator("#select3").selectOption({value:"India"})

   await page.locator("#select5").selectOption({value:"Jammu And Kashmir"});

await page.locator('//select[@class="border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"]').nth(2).selectOption({index:2});


})

test.only("multiselect dropdown",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1");

await page.locator("#select-multiple-native").selectOption({value:"Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops"});
//! optional --> using the keyboard action

await page.getByTitle("Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",{exact:true}).click();

await page.keyboard.press("Shift+ArrowDown");
await page.keyboard.press("Shift+ArrowDown");
await page.keyboard.press("Shift+ArrowDown");
await page.keyboard.press("Shift+ArrowDown");
await page.keyboard.press("Shift+ArrowDown");
await page.keyboard.press("Shift+ArrowDown");
await page.keyboard.press("Shift+ArrowDown");
await page.keyboard.press("Shift+ArrowDown");
await page.keyboard.press("Shift+ArrowDown");
await page.keyboard.press("Shift+ArrowDown");
await page.keyboard.press("Shift+ArrowDown");


await page.getByRole("button",{name:"Add"}).click()


})

test("customdropdown",async({page})=>{

await page.goto("https://www.amazon.in/s?k=shoes&crid=39QFMSSQK00OF&sprefix=shoe%2Caps%2C312&ref=nb_sb_noss_2");

await page.locator('#a-autoid-0-announce').click({force:true});

await page.locator('//a[@class="a-dropdown-link"]').first().waitFor();

let options=await page.locator('//a[@class="a-dropdown-link"]').all();

//console.log(options);

for(let option of options){

   let text=await option.textContent()//price:high to low

   //if(text=="Best Sellers")
   if(text?.includes('Best')){

      await option.click()
   }
}

})

test("Autosuggestion dropdown",async({page})=>{

await page.goto("https://www.amazon.in/");

await page.getByPlaceholder("Search Amazon.in",{exact:true}).fill("shoes")

await page.locator('//div[@role="row"]').first().waitFor();

// let allautosuggest=await page.locator('//div[@role="row"]').all();

// for(let option of allautosuggest){

//    let text= await option.textContent()

//    if(text?.includes("woman")){

//       await option.click();
//       break;
//    }
// }


await page.keyboard.press("ArrowDown");
await page.keyboard.press("ArrowDown");
await page.keyboard.press("ArrowDown");
await page.keyboard.press("ArrowDown");
await page.keyboard.press("ArrowDown");
await page.keyboard.press("ArrowDown");
await page.keyboard.press("ArrowDown");
await page.keyboard.press("ArrowDown");

await page.keyboard.press("Enter")

})