import {readFile} from "fs/promises";
const readData =async(fileName)=>{
    try{
    const content = await readFile(fileName, "utf-8");
    return content;
}catch(e){
    console.log(e.message);
    console.log("File not found");
}
finally{
    console.log("read data finished");
}
};
const writeData =async(fileName, content )=>{
try {
    await writeFile(fileName, content);
} catch (error) {
    console.log(error.message); 
}
};
const appendData =async(fileName, content )=>{
   try{
       await appendFile(fileName, content);
   } catch (error) {
       console.log(error.message);
   }
};
const deleteData =async(fileName)=>{
    try{
        await unlink(fileName);
    } catch (error) {
        console.log(error.message);
    }
};
// if a function uses await keyword then the func must be async
const data = await readData("file1.js");
console.log(data);
