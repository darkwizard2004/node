const fs = require('fs'); //commonJS
const { resourceLimits } = require('worker_threads');

// import fs from 'fs'  //module 


// CREATE
// fs.writeFileSync("mak.txt", "hey, welcome to mak file.");

// fs.writeFile("mms.txt", "welcome jay", {flag: "w", encoding: "utf-8"}, (err,result)=> {
//     if(err) throw err;
//     else{
//         console.log("file written successfully");
//     }
// })

// READ 

//using readFileSync()

// 1st way to convert buffer into string or readable format
// const data = fs.readFileSync("mak.txt", {encoding:'utf-8'}); //first method using {}
// const data = fs.readFileSync("mak.txt", 'utf-8'); //second method
// console.log(data);

// 2nd way to convert buffer into String.
// const data = fs.readFileSync("mak.txt",{});
// console.log(data.toString());

// using readFile

// fs.readFile("mak.txt", 'utf-8', (err,result)=> {
// fs.readFile("mak.txt", {encoding:'utf-8'}, (err,result)=> {
//     if(err) throw err;
//     else{
//         console.log(result);
//     }
// })

// or we can write like

// fs.readFile("mak.txt", {},(err,result)=> {
//     if(err) throw err;
//     else{
//         console.log(result.toString());
//     }
// })

//UPDATE

// fs.appendFileSync("mak.txt"," how are you doing lately");

// fs.appendFile("mms.txt","\ni hope you are enjoying well",(err,result)=>{
//     if(err) throw err
//     else(
//         console.log("file update is successful")
//     )
// })

// COPY
// fs.copyFileSync("mak.txt","pmg.txt");

// fs.copyFile("mms.txt","pmg2.txt",(err,result)=>{
//     if(err) throw err
//     else{
//         console.log("file copied successful");
//     }
// })

// DELETE

// fs.unlinkSync("pmg.txt");

// fs.unlink("pmg2.txt", (err,result)=>{
//     if (err) throw err
//     else{
//         console.log("file deleted successfully")
//     }
// })

//update and copy can create new file if required.
