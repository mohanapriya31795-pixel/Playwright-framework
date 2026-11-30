import {test} from "@playwright/test"

import Regpage from "../DDT/pageobjectmodel/taskonpom.page";


test("TaskPOM login",async({page})=>{

//creating object of POM class

let RegLoginpage= new Regpage(page)

await page.goto("https://demoqa.com/automation-practice-form");

await RegLoginpage.textName.fill("Mohanapriya")

await RegLoginpage.textLastName.fill("Rajendran")

await RegLoginpage.textEmail.fill("Mohanapriya@example.com")

await RegLoginpage.buttonGender.click();

await RegLoginpage.textmobile.fill("7358405473");

await RegLoginpage.textDateofBirth.fill("19 Nov 2026")

//await RegLoginpage.textSubjects.click()


await RegLoginpage.checkboxhobbies.check()



await RegLoginpage.uploadfilepictures.setInputFiles("C:/Users/SathishPc/Downloads/marvols-woman-10301274_1920.jpg")

await RegLoginpage.textCurrentAddress.fill("18,MGR Street,Mahatma Gandhi Nagar,Taramani")

await RegLoginpage.dropdownState.click();

await RegLoginpage.dropdownStateOption.click();

await RegLoginpage.dropdownCity.click();

await RegLoginpage.dropdownCityOption.click();




})