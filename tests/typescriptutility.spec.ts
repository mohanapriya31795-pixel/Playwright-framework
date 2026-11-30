import {test} from "@playwright/test";

import{ getCuurentdate, getDate, getRandomNumber, getRandomstring, getTimestamp} from "../DDT/pageobjectmodel/Utilities/typescriptutility"


test("typescript utilities" , async()=>{


    let data = await getRandomNumber(121212121212, 202020202020)
     console.log(data)  



     let data1 = await getRandomstring(5);
     console.log(data1+"@gmail.com")


     let date = await getCuurentdate();

     console.log(date);

     let timestamp = await getTimestamp()
     console.log(timestamp) ;

     console.log(getDate(15));
})

//output

// Running 1 test using 1 worker
// [chromium] › tests\typescriptutility.spec.ts:6:5 › typescript utilities
// 171229414617
// 8mfnl@gmail.com
// 2026-11-25
// 1795620765799
// 2026-12-10
//   1 passed (625ms)