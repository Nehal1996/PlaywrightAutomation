const { resolve } = require("node:dns");

function abc(callback){

    return new Promise((resolve)=>{

        setTimeout(()=>{
             console.log("datafeatched");
        const data="sampledata";
        resolve(data);
       
        },2000);
    });
}

async function getdata(){
const data=await abc();
console.log(data);
}

getdata();