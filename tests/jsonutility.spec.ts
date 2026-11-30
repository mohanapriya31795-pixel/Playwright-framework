import {test} from "@playwright/test";

import {readJson} from "../DDT/pageobjectmodel/Utilities/jsonutilities";

let data= readJson("C:/Users/SathishPc/OneDrive/Desktop/Playwright_Eve_batchN/DDT/jsoninvalid.json")

test("json",async()=>{

console.log(data.valid)

console.log(data.invalid)

})

// output

// Running 1 test using 1 worker
// [chromium] › tests\jsonutility.spec.ts:7:5 › json
// [
//   {
//     url: 'https://practicetestautomation.com/practice-test-login/',
//     username: 'student',
//     password: 'Password123'
//   },
//   {
//     url: 'https://practicetestautomation.com/practice-test-login/',
//     username: 'student',
//     password: 'Password123'
//   }
// ]
// [
//   {
//     url: 'https://practicetestautomation.com/practice-test-login/',
//     username: 'stunt',
//     password: 'Password123'
//   },
//   {
//     url: 'https://practicetestautomation.com/practice-test-login/',
//     username: 'sudent',
//     password: 'Password123'
//   }
// ]
//   1 passed (561ms)