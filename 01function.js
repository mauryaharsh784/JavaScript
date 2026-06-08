function sayMyName(){
    console.log("h");
    console.log("a");
    console.log("r");
    console.log("s");
    console.log("h");    
}
    //sayMyName()
    // function addTwoNumber(n1,n2){
    //     console.log(n1+n2);
        
    // }
    // function addTwoNumber(n1,n2){
    //    // let result=n1+n2
    //     return n1+n2;
       
        
        
    // }
    //  const result=addTwoNumber(3,5);
    //  console.log("result:",result);

    /*function loginUserMessage(username){
        //if(username===undefined){ same
        if(!username){ 
            console.log("plz enter a username");
            return
            
        }
        return `${username} just logged in`
    }
    console.log(loginUserMessage("harsh"));
    console.log(loginUserMessage());//value cannot be passed after give  me result  undifined result********************interviwe****
    //function calculateCarPrice(...n1){//rest opeator ...n1
    function calculateCarPrice(val1,val2, ...n1){
        return  n1;
    }
    console.log(calculateCarPrice(200,400,500));*/
    const user={
        username:"Harsh",
        price:199
    }
    function handleObject(anyobject){
        console.log(`Username is ${anyobject.username} and price is ${anyobject.price} `);
        
    }
    //handleObject(user);
    handleObject({
        username:"sam",
        price:399,

    })
    const myNewArray=[200,400,100]
    function returnSecondvalue(getArray){
        return getArray[2]
    }
    console.log(returnSecondvalue(myNewArray));
    
    

    
    
    
     