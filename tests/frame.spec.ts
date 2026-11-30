import {test,expect} from "@playwright/test"

test("frame",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/");

    let frames=await page.frames()

    //console.log(frames.length);//7
    
    
    for(let frame of frames){

        console.log(await frame.title())//7(5 by frame tag,1 by iframe,1 whole page)
    }
    
//!approach 1-->

const frame1= await page.frameLocator('//frame[@src="frame_1.html"]');

await frame1.locator('//input[@name="mytext1"]').fill("heloooooo");

//output
// Frames - Web Automation Test
// Web Test
// Web Test
// Web Test
// Web Test
// Web Test
// Form Filling Demo Page

//!approach 2-->

const frame2= await page.locator('//frame[@src="frame_2.html"]').contentFrame();

await frame2.locator('//input[@name="mytext2"]').fill("byeeeee");

//! do for frame4 and frame5

//const frame4= await page.frameLocator('//frame[@src="frame_4.html"]');

const frame4= await page.locator('//frame[@src="frame_4.html"]').contentFrame();

await frame4.locator('//input[@name="mytext4"]').fill("Welcome");


const frame5=await page.frameLocator('//frame[@src="frame_5.html"]');

// const frame5=await page.locator('//frame[@src="frame_5.html"]').contentFrame();

await frame5.locator('//input[@name="mytext5"]').fill("filled success");




    })

test("nexted frame",async({page})=>{

   await page.goto("https://ui.vision/demo/webtest/frames/");
   
   const frame3=await page.frameLocator('//frame[@src="frame_3.html"]');

   await frame3.locator('//input[@name="mytext3"]').fill("hello JIO");

   //! case 1 -->

   const innerframe=await frame3.frameLocator('//iframe').locator('//div[@class="AB7Lab Id5V1"]').nth(1);

await innerframe.check();

await expect(innerframe).toBeChecked();

//!case 2-->

const innerframe2= await frame3.frameLocator('//iframe')

const innerlocator=await innerframe2.locator('#i21')

await innerlocator.check();

await expect(innerlocator).toBeChecked();


})

test.only("date",async({page})=>{


    await page.goto("https://demoapps.qspiders.com/ui/datePick");

    await page.getByPlaceholder("Select A Date",{exact:true}).fill("3/11/2026");

})