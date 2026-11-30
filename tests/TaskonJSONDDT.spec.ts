import {test} from "@playwright/test";

import Regpage from "../DDT/pageobjectmodel/taskonpom.page";

import data from "../DDT/jsonreg.json";


test("Pom-method+DDT",async({page})=>{

 for(let testdata of data)   {

let Reg=new Regpage(page);

await Reg.RegpageMethod(testdata.url,
    testdata.name,testdata.lastname,
    testdata.email,testdata.gender,
    testdata.mob,testdata.hobbies,
    testdata.picturepath,testdata.address,
    testdata.state,testdata.city

);

 }

});