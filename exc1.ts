// declare string array
let myTasks:string[] = [];

//method for adding a string to the myTask array
//number as the return type
let addTask = (task:string):number=>{
myTasks.push(task);
//output a message to user
console.log("String added");
//retuern the length of the string array
return myTasks.length;
}

// method for listing each string in the array
function listAllTasks():void{
    for (let i=0;i < myTasks.length;i++){
        console.log("Task: " + myTasks[i] + " is in my tasks list")
    }
}

//method for deleting a string from the myTask array
//number as the return type
let deleteTask = (task:string):number=>{
    //let index equal to the index of the string in the array
let index:number = myTasks.indexOf(task);
// if index is -1 (not in the array)
if (index === -1){
    //output message
    console.log(task + " is not in the array");
} else{
    //delete string
    myTasks.splice(index, 1);
    console.log("Deletion completed");
}
//return the length of the string array
return myTasks.length;
}

// call methods
addTask("Work");
addTask("Eat");
listAllTasks();
deleteTask("Eat");
listAllTasks();

