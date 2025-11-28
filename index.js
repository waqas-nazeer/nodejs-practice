

const fsPromises = require('fs').promises;
const path = require('path')
// import { readFile } from "node:fs";


// readFile('./files/starter.txt','utf8', (err, data) => {
// fs.readFile('./files/starter.txt','utf8', (err, data) => {
// fs.readFile(path.join(__dirname, 'files','starter.txt'),'utf8', (err, data) => {
// if(err) throw err;
// console.log(data);

// })

const fileOps = async() => {
    try {
       const data = await fsPromises.readFile(path.join(__dirname, 'files','starter.txt'),'utf8');
       console.log(data);
        await fsPromises.unlink(path.join(__dirname,'files','starter.txt'));
       await fsPromises.writeFile(path.join(__dirname,'files', 'promises.txt'), data);
       await fsPromises.appendFile(path.join(__dirname, 'files','promises.txt'), '\n\n Nice to meet you');
       await fsPromises.rename(path.join(__dirname, 'files','promises.txt'), path.join(__dirname, 'files', 'newpromises.txt'));

       const newData = await fsPromises.readFile(path.join(__dirname, 'files','newpromises.txt'),'utf8');
       console.log(newData);
       
        
    } catch (error) {
        console.log(error)
    }
}
fileOps()

// console.log('hello....');

// fs.writeFile(path.join(__dirname, 'files', 'reply.txt'), 'Nice to meet you' ,(err) => {
//     if (err) throw err;

//     console.log('Write complete');
    
//     fs.appendFile(path.join(__dirname, 'files', 'reply.txt'), '\n\nYes it is ', (err) => {
// if (err) throw err;
// console.log('Append complete');

//     fs.rename(path.join(__dirname, 'files', 'reply.txt'), path.join(__dirname, 'files', 'newReply.txt'), (err) => {
// if (err) throw err;
// console.log('newReply complete');
// })
// })
    
// })



process.on('uncaughtException', err => {
    console.error(`there was an uncought error: ${err}`);
    process.exit(1)
    
})

