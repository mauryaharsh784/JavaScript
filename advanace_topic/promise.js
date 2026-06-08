//promise is object representing the eventual completion or failure of asynthronace opretion:
// const promiseOne= new Promise(function(reslove,reject){
//     // do an asyn task
//     //db calls cryptography network
//     setTimeout(function(){
//         console.log('Asyn task is compelet');
//         reslove()
        
//     },1000)
// })
// promiseOne.then(function(){
//     console.log("promise consume");
    
// })
// new Promise(function(resolve,reject){
//     setTimeout(function(){
//         console.log("asyn taks2");
//         resolve
        
//     },1000)
// }).then(function(){
//     console.log("asy 2 resole")
// })

const promiseThree= new Promise(function(resolve ,reject){ 
setTimeout(function(){
    resolve({username:"harsh",email:"xyz@gmail.com"})
},1000)

})
promiseThree.then(function(user){
    console.log(user);
    
})
const promiseFour= new Promise(function(reslove,reject){
    setTimeout(function(){
        let error=false;
        if(!error){
            reslove({username:"harsh",password:"1234"})
        } else{
            reject('ERROR:somthing went worng')
            
        }
        
    },1000)
})
 const username=promiseFour.then((user) => {
    console.log(user);
    return user.username
    
}).then((username) => {
    console.log(username);
    
}).catch(function(error){
    console.log(error);
    
}).finally(() => console.log("this is promise is resolve"))


const promiseFive= new Promise(function(resolve,reject){
    setTimeout(function(){
        let error=false
        if(!error){
            resolve({username:"javaScript",password:"2435"})

        }else{
            reject('ERROR:js went worng')
        }
    },1000)
});
async function  consumePromiseFive() {
    try{ 
    const response=await promiseFive
    console.log(response);
    } catch(error){
        console.log(error);
        
    }   
}
consumePromiseFive()




