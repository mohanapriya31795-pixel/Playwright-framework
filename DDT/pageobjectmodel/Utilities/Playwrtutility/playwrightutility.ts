// import {Page,expect,Locator} from "@playwright/test";

// export async function verifyTitleAndURL(

//   page:Page,
//   expectedTitle: string | RegExp,
//   expectedURL : string | RegExp,
//   //expectedText:Locator,
//   //extext:string | RegExp
// ){
//    await expect(page).toHaveTitle(expectedTitle);
//    await expect(page).toHaveURL(expectedURL);
//    //await expert (expectedText).toContainText(extext)

// }

// export async function uploadsinglefile(
//    fileinput:Locator,
//    filepath:string


// ){

//     await fileinput.setInputFiles(filepath)
// }

// export async function uploadmultiplefiles(

//    fileinput:Locator,
//    filepath: string[]

// ){

//     await fileinput.setInputFiles(filepath)
// }

// export async function handledialogs(

// page:Page,
// confirmation: "accept"|"dismiss"="accept",

// prompttext ?:string

// )
// {
// page.once("dialog",async (dialog)=>{
 
//    console.log(dialog.type() ,dialog.message());
//    if(dialog.type()==="alert"){

//      await dialog.accept();

//    }
//    else if(dialog.type()==="confirm"){

//     await  (confirmation ==="accept" ? dialog.accept():dialog.dismiss());

//    }
//    else{

//     await (prompttext !==undefined ? dialog.accept(prompttext) : dialog.dismiss())


//    }



// })





// }


import { Page,expect,Locator } from "@playwright/test";

export async function verifyTitleAndURL(
   page:Page ,
   expectedTitle : string | RegExp ,
   expectedURL : string | RegExp ,
  // expectedText:Locator ,
  // exText:string | RegExp
){
 await expect(page).toHaveTitle(expectedTitle);
 await expect(page).toHaveURL(expectedURL);
 //await expect(expectedText).toContainText(exText)

}

export async function uploadsinglefile(
    fileinput :Locator ,
    filepath :string
){

await fileinput.setInputFiles(filepath)

}

export async function uploadmultiplefile(
    fileinput :Locator ,
    filepath :string[]
){

await fileinput.setInputFiles(filepath)

}



export async function handledialogs(
page : Page,
confirmAction : "accept" | "dismiss" = "accept",
promttext ?: string

)
{
   page.once("dialog",async(dialog)=>{

        console.log(dialog.type() , dialog.message());

        if (dialog.type()==="alert")
        {
          await dialog.accept();
        }
        else if(dialog.type()==="confirm"){
          await (confirmAction ==="accept" ? dialog.accept(): dialog.dismiss());
        }
       else{
        await (promttext !== undefined ? dialog.accept(promttext) : dialog.dismiss());
       }


   })


} 