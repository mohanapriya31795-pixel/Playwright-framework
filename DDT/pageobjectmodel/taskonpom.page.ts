import { Locator,Page } from "@playwright/test";

class Regpage{

page1:Page

name: Locator
lastName:Locator
email: Locator

gender:Locator

mob:Locator

// year: Locator

// month:Locator

//textSubjects:Locator



hobbies:Locator

picturepath:Locator
address: Locator

state:Locator

stateOption:Locator

city: Locator

cityOption:Locator



constructor(page:Page){
   this.page1=page;

  this.name=page.locator('#firstName');

  this.lastName= page.locator('#lastName');
  this.email=page.locator('#userEmail');
  this.gender= page.locator('#gender-radio-1');

  this.mob=page.locator('#userNumber');

  // this.year=page.locator('#dateOfBirthInput')

  // this.month=page.locator('#dateOfBirthInput')

 //this.textSubjects=page.locator('#subjectsContainer')



  this.hobbies =page.locator('#hobbies-checkbox-1');

  this.picturepath=page.locator('#uploadPicture');

  this.address=page.locator('#currentAddress');

  this.state=page.locator('#state');

  this.stateOption=page.getByText('#state');

  this.city=page.locator('#city');

  this.cityOption=page.getByText('#city');
}

async RegpageMethod(url:any,
  name:any,
  lastName:any,
  email:any,
  gender:any,
  mob:any,
  // year:any,
  // month:any,
  hobbies:any,
  picturepath:any,
  address:any,
  state:any,
  city:any
  )

{

await this.page1.goto(url);

await this.name.fill(name);

await this.lastName.fill(lastName);

await this.email.fill(email);
//Dynamic gender selection
await this.page1.getByText(gender,{ exact: true }).click();

await this.mob.fill(mob);

// await this.month.fill(month);

// await this.year.fill(year);
//Multiple hobbies selection
for (let hobby of hobbies) {

 await this.page1.getByText(hobby, { exact: true }).click();

}

await this.picturepath.setInputFiles(picturepath)

await this.address.fill(address)

await this.state.click()

await this.page1.getByText(state,{exact:true}).click();

await this.city.click();

await this.page1.getByText(city,{exact:true}).click();



}
}
export default Regpage;


