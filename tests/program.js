const Student=[{name:"Bob",score:30},{name:"Bravo",score:99},{name:"Sebastian",score:78},{name:"Charlie",score:20},{name:"Peter",score:57}];

const value=Student.filter(abc=>abc.score>=38);

console.log(value);

const upper=value.map(abc=>abc.name.toUpperCase());
console.log(upper);

const totalscore=value.reduce(function(acc,abc){
    acc=acc+abc.score;
    return acc;
},0);

console.log(totalscore);