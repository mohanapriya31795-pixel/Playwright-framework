//POM using Properties

//Step 1: Create Page File

// import { Locator,Page } from "@playwright/test";

// class Login{


//     page1:Page;

//     txtusername:Locator;
//     textpassword: Locator;
//     btnSubmit:Locator;


//     constructor(page:Page){

//      this.page1=page;

//      this.txtusername = page.getByLabel("Username",{exact:true});

//      this.textpassword=page.getByLabel("Password",{exact:true});

//      this.btnSubmit= page.getByRole("button",{name:"Submit",exact:true});

// }

// }
// export default Login

//this makes the login class accessible to other Typescript files
//with that we can import this class into test file.

//POM using Methods

// import { Locator, Page } from "@playwright/test";
// class Login {
// page1: Page;
// txtusername: Locator;
// txtpassword: Locator;
// btnSubmit: Locator;
// constructor(page: Page) {
// this.page1 = page;
// this.txtusername = page.getByLabel("Username", { exact: true });
// this.txtpassword = page.getByLabel("Password", { exact: true });
// this.btnSubmit = page.getByRole("button", { name: "Submit", exact: true });
// }
// async loginMethod(url: any, username: any, password: any) {
// await this.page1.goto(url);
// await this.txtusername.fill(username);
// await this.txtpassword.fill(password);
// await this.btnSubmit.click();
// }
// }
// export default Login;


//POM+Method+DDT

// import { Locator, Page } from "@playwright/test";
// class Login {
// page1: Page;
// txtusername: Locator;
// txtpassword: Locator;
// btnSubmit: Locator;
// constructor(page: Page) {
// this.page1 = page;
// this.txtusername = page.getByLabel("Username", { exact: true });
// this.txtpassword = page.getByLabel("Password", { exact: true });
// this.btnSubmit = page.getByRole("button", { name: "Submit", exact: true });
// }
// async loginMethod(url: any, username: any, password: any) {
// await this.page1.goto(url);
// await this.txtusername.fill(username);
// await this.txtpassword.fill(password);
// await this.btnSubmit.click();
// }
// }
// export default Login;


//POM +DDT using Properties

import { Locator, Page } from "@playwright/test";
class Login {
page1: Page;
txtusername: Locator;
txtpassword: Locator;
btnSubmit: Locator;
constructor(page: Page) {
this.page1 = page;
this.txtusername = page.getByLabel("Username", { exact: true });
this.txtpassword = page.getByLabel("Password", { exact: true });
this.btnSubmit = page.getByRole("button", { name: "Submit", exact: true });
}
}
export default Login;





