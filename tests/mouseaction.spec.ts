import{test,expect} from "@playwright/test"
//default click
// test("mouse action",async({page})=>{

// await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0");

// await page.locator("#btn").click();
// //!  bydefault click() will perform left click

// let value1='You selected "Yes"';

// await expect(value1).toContain('You selected "Yes"');


//Right click

// await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1");
// //await page.locator('#btn_a').click()
// await page.locator('#btn_a').click({button:"right",clickCount:6})

// await page.getByText('Yes',{exact:true}).click({delay:5000,force:true})

//? button --> it will specify which mouse action should be click,bydefault it will perform left

//? clickcount --> it will specify the number of mouse click

//? delay--> it will specify the time between the press and release of the mouse button

//?force -->if the element is disabled ,force will help to forcefully click on it



// })

test("dbclick",async({page})=>{

await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2");

// await page.locator('#btn_a').click({clickCount:2});
// await page.locator('#btn_a').dblclick()

// await page.locator('#btn_b').click({clickCount:2});
await page.locator('#btn_b').dblclick();

})

test("hover,down,up",async({page})=>{

await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0");

await page.locator('#circle').hover();
//! hover --> it will hover the cursor on the specified element

//? down -->it is used to press the mouse button

//? up --> it is used to release the mouse button

await page.mouse.down();
await page.waitForTimeout(5000);

await page.mouse.up();

await page.locator('#circle').click({delay:5000})

})

test("move,boundingbox",async({page})=>{

await page.goto("https://demoapps.qspiders.com/ui/mouseHover?sublist=0");

//!boundingBox() a bounding box is the posiion and size of a webelement on the page
//! the size will be represented using X and Y coordinators,width,height

let box=await page.locator('.w-6.h-6.mt-4.absolute.ml-72.cursor-pointer').boundingBox();
console.log(box);

//output
// Running 1 test using 1 worker
// [chromium] › tests\mouseaction.spec.ts:67:6 › move,boundingbox
// { x: 734.984375, y: 248.46875, width: 19.5, height: 19.5 }
//   1 passed (6.6s)

//!move() means moving the mouse pointer from its current position to a specified location
//! location or the web element

await page.locator('.w-6.h-6.mt-4.absolute.ml-72.cursor-pointer').hover();

await page.mouse.move(734.984375,248.46875);

})


test("scrolling",async({page})=>{

await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical");
await page.setViewportSize({width:600,height:400});

await page.locator('[type="checkbox"]').scrollIntoViewIfNeeded();

await page.locator ('[type="checkbox"]').click();

//! vertical scrolling

await page.mouse.wheel(0,1000);
await page.mouse.wheel(0,-900);

//! horizontal scrolling

// await page.goto("https://demoapps.qspiders.com/ui/scroll/newHorizontal?scenario=1");

// await page.getByText('Open In New Tab').click();
// await page.setViewportSize({width:600,height:400})
// await page.mouse.wheel(1000,0);

// await page.mouse.wheel(-600,0);

});

//!Case 1: 

test.only("drag and drop",async({page})=>{

// await page.goto("https://demoapps.qspiders.com/ui/dragDrop?sublist=0");

// await page.getByText('Drag Me',{exact:true}).hover();

// await page.mouse.down();

// await page.mouse.move(200,500);

// await page.mouse.up();

//! Case 2:

// await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2");
// await page.getByText('Mobile Charger',{exact:true}).hover();

// await page.mouse.down();

// await page.locator('//div[text()="Mobile Accessories"]/parent::div').hover();

// await page.mouse.up();


//!Case 3:

//dragto

await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2");

await page.getByText('Mobile Charger',{exact:true}).dragTo
(await page.locator('//div[text()="Mobile Accessories"]/parent::div'))

//dragAnddrop()

//await page.dragAndDrop("#item","#target");


await page.getByText('Laptop Charger',{exact:true}).dragTo

(await page.locator('//div[text()="Laptop Accessories"]/parent::div'))

await page.getByText('Mobile Cover',{exact:true}).dragTo

(await page.locator('//div[text()="Mobile Accessories"]/parent::div'))

await page.getByText('Laptop Cover',{exact:true}).dragTo

(await page.locator('//div[text()="Laptop Accessories"]/parent::div'))


})