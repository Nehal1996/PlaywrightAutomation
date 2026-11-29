function fetchdata(callback){

    setTimeout(function abc(){

        console.log("datafeatched");
        const data="sampledata";
        callback(data);
    },2000)
}

function getdata(data){
    console.log('getdata',data);
}

fetchdata(getdata);