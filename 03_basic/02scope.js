/**var c=300
let a=300;

if(true){ 
let a=10
const b=20
//var c=30
}
console.log(a);// when we are inspact the browser to go in console the scope will we diffrent: and dfferent scope of code 
//console.log(b);
//console.log(c);*/
function one(){
    const username="harsh";
    function two(){
        const website="youtube"
        console.log(username);
        
    }
    //console.log(website);
    //two();
    

}
//one()
//+++++++++++++++++++++++++++++++interesting++++++++++++++++++++
console.log(addone(5))
function addone(num){
    return num+1
}


//whisting conspect of javaScript
addTwo(5)
const addTwo=function(num){
    return num+2
}
