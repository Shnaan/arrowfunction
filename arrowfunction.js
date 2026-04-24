/* Task 1: No Parameters: Activate Hyperdrive */
// TODO: Write an arrow function named `activateHyperdrive` with no parameters that print `"Hyperdrive activated!"` to the console. Call `activateHyperdrive` to test it.

const activateHyperdrive = ()=>console.log("Hyperdrive activated!");


activateHyperdrive();
/* Task 2: Implicit Return: Scan for Lifeforms */
// TODO: Create an arrow function named `scanForLife` that implicitly returns `"No lifeforms detected"` without using curly braces. Print the result of calling `scanForLife`.
const scanForLife = ()=> "No lifeforms detected";
console.log(scanForLife());
/* Task 3: Implicit Return with Objects: Log Coordinates */
// TODO: Write an arrow function named `currentCoordinates` that returns an object with properties `x`, `y`, and `z`, representing coordinates in space. Use implicit return. Print the returned object from `currentCoordinates`.
const currentCoordinates = ()=>({x:10,y:20,z:15});
console.log(currentCoordinates());
/* Task 4: Understanding `this`: Message from Home Base */
// TODO: Inside an object named `spacecraft`, create a method named `receiveMessage` using arrow function syntax. This method should log
//  `"Message received: "` followed by a message it receives as a parameter. Directly call `receiveMessage` within `spacecraft` and observe. Observe and explain the behavior 
// of `this` in this context as a comment.
const spacecraft = {
    name:"this call test",
     receiveMessageArrow:(msg)=>{
        console.log(`Message received:${msg}`);
        console.log(`this call using arrow function:${this.name}`);
  
    }
   
};
console.log(spacecraft.receiveMessageArrow("Hello World !"));


/*
 * Observations:
   Calling this return undefine, this context of the object not accessible 
    * TODO: Explain here.
   arrow function doesn’t have their own this context of their object  ,to access this of  an object context inside object’s functions use standard function
    */
