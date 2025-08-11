const fs=require('fs');

//create read and write stream
const readable=fs.createReadStream('buffer.txt');
const writable=fs.createWriteStream('copy.txt');

//pipe data from read stream to write stream
readable.pipe(writable);

writable.on("finish",()=>
{
    console.log("Filed copied using pipe.");
})