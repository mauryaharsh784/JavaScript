/*const userLoggedIn=true;
const debiteCard=true;
if(userLoggedIn && debiteCard){
    console.log("allow to buy course");
    
}
if(userLoggedInFromGoogle || userLoggedInFromEmail){
    console.log("user logged in");
    
} 
switch (key) {
    case value:
        
        break;

    default:
        break;
}
const month=11;
switch (month) {
    case 1: 
        console.log("jan");
        
        
        break;
    case 2: 
        console.log("feb");
        
        
        break;
    case 3: 
        console.log("march");
        
        
        break;
    case 4: 
        console.log("apr");
        
        
        break;
    case 5: 
        console.log("may");
        
        
        break;
    case 6: 
        console.log("jun");
        
        
        break;
    case 7: 
        console.log("july");
        
        
        break;
    case 8: 
        console.log("aungt");
        
        
        break;

    default:
        console.log("not match ");
        
        break;
}
const userEmail="harsh@goole.com";
if(userEmail){
    console.log("got user email");
    
}
console.log("do not have");
//false value:
false,0,-0,BigInt 0n,"",null,undefined,NaN

//turthy values:
"0",'false'," ",[],{} , function(){}

// Nullish Coalescing operatore (??): null undefined

let val1;
// val1=5??10  //5
//val1=null??10  //10
//var1=undefined??15  //undefined
val1=null ?? 10 ?? 20


console.log(val1);
//terniary operator
//const iceTeaPrice=100
//iceTeaPrice<=80 ? console.log("less than 80"):console.log("grater than 80");
//for (let i = 1; i <=11; i++) {
    //console.log(`Outer loop valu: ${i}`);
    for(let j=1;j<=10;j++){
        console.log(i+'*'+j+'='+i*j);
        
    }
    
    
}
let myArray=["flash","b","c"]
for (let index = 0; index < myArray.length; index++) {
    const element = myArray[index];
    console.log(element);
    
    
}
for (let index = 1; index <=20; index++) {
    if(index==5){
        console.log(`dectected 5`);
        continue;
        
    }
    console.log(`value of i is ${index}`);  
}
// for of loop:
//["","",""]
//[{} {} {}]
const arr=[1,2,3,45,6]
for (const element of arr) {
    console.log(arr);
    
}
const grettings ="helloworld"
for (const greet of grettings) {
    console.log(`Each char is ${greet}`);
    
}
//map:
const map= new Map()
map.set('IN',"India")
map.set('Usa',"united state of america")
map.set('fr',"france")
console.log(map);
for(const [key, value] of map){
    console.log(key,':-',value);
    
}
const myObject={
    game1:'NFS',
    game2:'sgdd',
}
for(const [key, value] of myObject){
    console.log(key,':-',value);
    
} 
 const myOb={
    js:'javaScript',
    cpp:"c++",
    rb:"ruby",
    swift:"swift by "
 }
 for (const key in myOb) {
    console.log(`${key} shortcut is for ${myOb[key]}`);
    
 }
const pro=["js","rb","py","java"];
for (const key in pro) {
    console.log(`${key} shortcut is for ${pro[key]}`);
    
 }
const map= new Map()
map.set('IN',"India")
map.set('Usa',"united state of america")
map.set('fr',"france")
console.log(map);
for (const key in map) {
    console.log($(value));
    
}
//for each loop:
const coding=["js","rb","py","java"];

// coding.forEach( function (item){
//     console.log(item);
    
// })
// coding.forEach((item) =>{
//     console.log(item);
    
// })

// function print(item) {
//     console.log(item);
    
// }
// coding.forEach(print)
// coding.forEach((item,index,arr)=>{
//     console.log(item,index,arr);
    
// })
const myArray=[
    {
        langName:"java",
        langFileName:"js",
    },
    {
        langName:"java",
        langFileName:"js",
    },
    {
        langName:"jata",
        langFileName:"jos",
    },
]
myArray.forEach((item)=>{
    console.log(item.langName);
    
})
const myNum=[1,2,3,45,5]
 const newNum=myNum.filter((num) => {
   return num>4//always writeup return :
})
console.log(newNum);
const myNum=[1,2,3,4,5,6,7,8]
//const newNum=myNum.map((num)=> num*10)
const newNum=myNum
            .map((num) => num*10)
            .map((num) => num+1)
            .filter((num) => num>=5)
console.log(newNum);


//reduse mathod: Array.reduce()*/
const myNums=[1,2,3]
// const myTotal=myNums.reduce(function (acc,currval){
//     console.log(`acc:${acc} and curral:${currval}`);
//     return acc+currval
    
// },0)

// const myTotal=myNums.reduce((acc,curr) =>

// acc+curr,0)
// console.log(myTotal);

const shopingCart=[ 
    {
         itemName:"data Science",
        price:600
    },
    {
         itemName:"web Science",
        price:600
    },
    {
         itemName:"mobile Science",
        price:600
    },
    {
         itemName:"clone Science",
        price:600
    },
]
 const priceTopay=shopingCart.reduce((acc, item) => acc+item.price,0)

console.log(priceTopay);


