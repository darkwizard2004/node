// const fs = require('fs');

// blocking code example

// console.log(1); 
// let data = fs.readFileSync("mak.txt", 'utf-8');
// console.log(data);
// console.log(2);
// console.log(3);
// console.log(4);

// non-blocking code example

const fs = require('fs');


console.log(1);
fs.readFile("mak.txt", 'utf-8',(err,result)=>{
    if(err) throw err;
    else{
        console.log(result);
    }
});
console.log(2);
console.log(3);
console.log(4);