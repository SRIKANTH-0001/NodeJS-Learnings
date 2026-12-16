const fs=require('fs');

const events=require('events');
const eventEmitter=new events.EventEmitter();

//To check whether the file is open
const rs=fs.createReadStream("./SampleFiles");
rs.on('open',()=>{
    console.log("The file is Open!");
})

//Create an Event Handler
let barkEventHandler=()=>{
    console.log("I heard the barking sound of Dogs! ");
}

let shoutEventHandler=()=>{
    console.log("My friends are shouting louder!");
}

eventEmitter.on('bark',barkEventHandler);
eventEmitter.on('shout',shoutEventHandler);

eventEmitter.emit('bark');
eventEmitter.emit('shout');

console.log("___________________________________________________________");

//Passing Arguments to Event Handlers
eventEmitter.on('studentJoined',(studName,dept)=>{
    console.log("New Student has Joined!");
    console.log("Student Name : "+studName);
    console.log("Student Department : "+dept);
})

eventEmitter.emit('studentJoined','SRIKANTH K',"CSE");
console.log("___________________________________________________________");

//Handling events only once
  eventEmitter.once('conn',()=>{
    console.log("First connection is Established!");
  });

  eventEmitter.emit('conn');
  //Second one won't work cz,I used "once" function instead on
  eventEmitter.emit('conn');
  console.log("_____________________________________________________");
  

  //Handling the errors
    eventEmitter.on('error', (err) => {
        console.error('An error occurred:', err.message);
    });

    eventEmitter.emit('error',new Error("Something Went Wrong!...."))

