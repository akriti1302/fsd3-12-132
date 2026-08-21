

import {mkdir} from "fs/promises";
 //create recursive directory
//  await mkdir("uploads/resumes", {recursive:true});

  //create single directory
// await mkdir("/upload/images");
 // remove directory
await rm("uploads", {recursive:true});
