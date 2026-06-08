// let fullName ="tony";
// console.log(fullName);
// const age =24;

// console.log(age);
// {
//     let a=5;
//     console.log(a);
// }
// let age = 34;
// let price=44.4;
// let fullName ="tony";
// let x= BigInt("243");

// const student={
//     fullname:"rahul kumar",
//     age :56,
//     cgpa:7.5,
//     ispassed:true
// };
// student["age"]= student["age"]+1;
// console.log(student["age"]);
// const product={
// tittle:"ballpen",
// rating:4,
// offer:5,
// price:270
// };
// product["rating"]=product["rating"]+8;
// console.log(product);
// const insta={
//     tittle:"harsh maurya",
//     followers:170,
//     following:70,
//     useName:"mauryaharsh255",
//     post:7

// };
// insta["followers"]=insta["followers"]+1;
// insta["post"]=insta["post"]+4;
// console.log(insta);
// console.log(typeof insta);
// console.log("hello world");
// let a=5;
// // a=a+1;
// let b=6;
// console.log(a+b);
// console.log("a=",a,"b=",b);
// console.log(a*b);
// console.log(a/b);
// console.log(a%b);
// console.log("a--=",a--);
// console.log("a++=",a++);
// console.log("--a=",--a);
// console.log("++a=",++a);
// // console.log(a+b=c)
// let a=5;
// let b="6";
// a+=6;
// console.log(a);
// a/=4;
// console.log(a);
// a **=4;
// console.log(a===b);
// console.log(a!==b);
// let cond1=a>b;
// let cond2= b>a;
// console.log(cond1  || cond2);
//let age =100;
// let mode="dark";
// let color;
// if(age< 18){
//     console.log("you can vote");
// }
// else{
//     console.log("you cannot vote");
// }
// if(age>18){
//     console.log("junior");

// } else if(age>60){
//     console.log("Senior");

// }
// else{
//     console.log("middile");
// }
// let mode="dark";
// let color;
// if(mode==="dark"){
//    color="black";
// }
// else if(mode==="blue"){
//     color="blue";
// }
// else{
//     color="white";
// }
// console.log(color);
// if(mode==="dark"){
//     console.log(mode);
// }
// let age =25;
// let result=age<18? "adult":"not adult";
// console.log(result);
//  let name =prompt("hello");
//  console.log(name);
// let num=prompt("enter the number");
// if(num%5===0){
//     console.log(num,"is multiple of 5");
// } else{
//     console.log(num,"is not multiple of 5");
// }
// let score=64;
// let grade;
// if(score=>80 && score<=100){
//    grade="a";
// }
// else if(score=>70 && score<=89){
//     grade="b";
// }
// else if(score=>60 && score<=69){
//     grade="c";
// }
// else if(score=>50 && score<=59){
//     grade="d";
// }
// console.log(grade);
//loops in js :
// for(let i=1;i<=10;i++){


// console.log("apna college");
// }
//calculate the sum 1 to 5;
// let sum=0;
// for(let i=1;i<=5;i++){
//     sum+=i;
    
// }
// console.log(sum);
// let i=20;
// do{
//     console.log(i);
//     i++;
// }while(i<=5);
//for of loop:
//  let student={
//     name:"rahul kumar",
//     age:20,
//     cgpa:7.5,
//     isPass:true,
//  };
// for(let key in student){
//     console.log("key=",key, "value=",student[key]);
// }
// let a;
// let count=0
// for(let i=1;i<=100;i++){
//    if(i%2===0){
//  console.log(i);

// count++;

//    }
   
    
// }
// console.log(count);
// let gameNum=25;
// let userNum=prompt("gess the game number");
// while(userNum!==gameNum){
//     userNum= prompt("you enter rong number");

// }
// console.log("congratulation, you enter right number");
// let str="apnacollege";
// let str2="harsh";
// console.log(str[8]);
// let specialString=`this is a template literral`;
// console.log(typeof specialString);
// let obj={
//     item:"pen",
//     cost:10,
// };
// let output=`the cost of ${obj.item} is ${obj.cost} rupees ${1+2+3+4}`;
// console.log(output);
// let str="APnacollege";
// let newstr=str.toUpperCase();
// let newstr1=str.toLowerCase();
// console.log(newstr);
// console.log(newstr1);

// console.log(str.length)
// let str="         apnacollege   js    "
// console.log(str.trim());
// let str1="hello";
// let str2="maurya";
// // console.log(str.slice());
// let res=str1.concat(str2);
// console.log(res);
// console.log(str1.replaceAll("lo","p"));
// console.log(str1.charAt(4));
// let fullName=prompt("entre the name ");
// let username="@"+fullName+fullName.length;
// console.log(username);
let marks=[97,82,75,64,36];
// console.log(marks);
// console.log(marks.length);
// let sum=0;
// for(let val of marks){
//     sum+=val;
// }
// let avg=sum/marks.length;
// console.log(avg);
// let items =[250,645,300,900,50];
// for(let i=0;i<items.length;i++){
//     let offer=items[i]/10;
//     items[i]-= offer;
// }
// console.log(items);
// let item=["paato","mango","apple"];
// item.pop("apple");
// console.log(item.toString());
// let marvel_heroes=["thor", "spidermsn","ironman"];
// let dcheroes=["ramesh","suresh","ganesh"];
// let heroes=marvel_heroes.concat(dcheroes);
// console.log(heroes);
// let val =dcheroes.shift();
// console.log("deleted",val);
// let arr=[1,2,3,4,5];
// arr.splice(2,1,101);
// console.log(arr);
// let arr=["bloomberg","microsoft","uber","google","ibm","netflix"];
// // arr.shift();
// // arr.splice(2, 2,"ola");
// arr.push("amazon")
// console.log(arr);
//## function in js:
// function myFunction(msg){
//     // console.log("welcome to abesec");
//     // console.log("welcome to javascript");
//     console.log(msg);

// }
// myFunction("today i am learn js");
// function Sum(a,b){
//     s=a+b;
//     return s;
    
// }
// let val = Sum(3,4);
// console.log(val);
// function sum(a,b){
// return a+b;
// }
// const arrowSum=(a,b) => {
//     console.log(a+b);
// };
// const arrowMul=(a,b) => {
//     console.log(a*b);
// }
// function countVowels(str){
//     let count=0;
// for(const char of str){
    
//     if(char==="a"|| char==="e"||char==="i"||char==="o"||char==="u"){
//         count++;
//     }
    
//     // console.log(char);
// }
//     console.log(count);
// }
// const countVow=(str) => {
// let count=0;
// for(const char of str){
    
//     if(char==="a"|| char==="e"||char==="i"||char==="o"||char==="u"){
//         count++;
//     }
    

// }
//    return count; 
// }
// let arr=[1,2,3,4,5];
// let arr2=["puene","bihar","up"]
// arr2.forEach((val) => {
//     console.log(val);
//     console.log(val.toUpperCase());
// });
// let nums=[1,2,3,4,5,6];
// // nums.forEach((num) => {
// //     console.log(num*num);
// // });
// let newArr=nums.map((val) => {
//     return val*val;
// });
// console.log(newArr);
// let arr=[1,2,3,4,5,6];
// let arr1=arr.filter((val) => {
// return val>3;
// });
// console.log(arr1);
// let arr=[1,2,3,4,5,6,7];
// let arr1=arr.map((val) => {
//     retrun val;
// })
// let arr =[2,3,4,5,6,7];
// const output=arr.reduce((prev,curr) => {
// return prev >curr? prev :curr;

// });
// console.log(output);
// let arr=[90,99,80,89,95 ,96];
// let arr1=arr.filter((val) =>{
//     return val>90;
// });
// console.log(arr1);
// let n=prompt("enter the number");
// let arr=[];
// for(let i=0;i<=n;i++){
//     arr[i]=i;
// }
// console.log(arr);
// let sum=arr.reduce((res,curr) => {
//     return res+curr;
// });
// let factorial=arr.reduce((res,curr) => {
//     return res*curr;
// });