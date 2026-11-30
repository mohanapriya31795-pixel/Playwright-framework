import fs from "fs"  //! file system

 export function readJson (filepath: string)

{

  return JSON.parse(fs.readFileSync(filepath,"utf-8"));


}