
const array1=[{name:'henry',score:100},{name:'john',score:190},{name:'david',score:20},{name:'peter',score:37}];

const passed=array1.filter(value=>value.score>=37);
console.log(passed);

const uppercase=passed.map(value=>value.name.toUpperCase());
console.log(uppercase);

const allscore=array1.reduce(function(ff,abc){
    ff=ff+abc.score;
    return ff;
},0);

console.log(allscore);