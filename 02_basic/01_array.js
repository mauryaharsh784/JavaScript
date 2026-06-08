const myArr=[1,2,3,4,5,6];
const myHeros=["a","b"]
 const myArr2=new Array(1,2,3,4);
/*
console.log(myArr[1]);
myArr.push(7)
console.log(myArr);
myArr.pop();
console.log(myArr);
//myArr.unshift(0);//add element first 
//myArr.shift()//2,3,4,5,6

//console.log(myArr.includes(6));
//console.log(myArr.indexOf(3));
const newArr=myArr.join();/****************interviwe**************
console.log(myArr);
console.log(newArr);
console.log(typeof newArr);
********Slice and Splice interviwe question******************************************************
console.log("A",myArr);
const myn1=myArr.slice(1,3);// Range not include 
console.log(myn1);
console.log("B",myArr);
const myn2=myArr.splice(1,3);//range is inculde and the array element is (1,2) two element is remove
console.log("c",myArr);
console.log(myn2);*/
const marvel_heroes=["a","b","c","d"]
const dc_heroes=["e","d","f"]
//marvel_heroes.push(dc_heroes);
//console.log(marvel_heroes);
//console.log(marvel_heroes[2][1]);
//  const allHeroes =marvel_heroes.concat(dc_heroes);
// console.log(allHeroes);
const all_new_heroes=[...marvel_heroes, ...dc_heroes]
//console.log(all_new_heroes);
const another_array=[1,2,3,[4,5,6],7,[6,7,[4,5]]]
const real_another_array=another_array.flat(Infinity);
console.log(real_another_array);
console.log(Array.isArray("harsh"));
console.log(Array.from("harsh"));
console.log(Array.from({name:"harsh"}));/******for** interviwe*****************************/
let score1=100;
let score2=200;
let score3=300;
console.log(Array.of(score1,score2,score3));



















