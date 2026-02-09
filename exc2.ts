//create interface myInter with methods and a string array
interface myInter{
    myTasks:string[];
    addTasks(task:string):number;
    listAllTasks():void;
    deleteTasks(task:string):number;
}

// create class tasks thta implements the interface
class Tasks implements myInter {
    //create the constructor
    constructor(){ }
    // declare string array
    myTasks:string[] = [];

    //method for adding a string to the myTask array
//number as the return type
addTasks(task:string):number{
    //use this. to reference my tasks as created outside the method
        this.myTasks.push(task);
        //output message
        console.log("String added");
        return this.myTasks.length;
}

// method for listing each string in the array
listAllTasks():void{
    for (let i=0;i < this.myTasks.length;i++){
        console.log("Task: " + this.myTasks[i] + " is in my tasks list")
    }
}

//method for deleting a string from the myTask array
//number as the return type
deleteTasks(task:string):number{
    //let index equal to the index of the string in the array
let index:number = this.myTasks.indexOf(task);
// if index is -1 (not in the array)
if (index === -1){
    // output message
    console.log(task + " is not in the array");
} else{
    //delete string from array
    this.myTasks.splice(index, 1);
    //output message
    console.log("Deletion completed");
}
//return length of array
return this.myTasks.length;
}

}

// call methods
let myTodo = new Tasks();
myTodo.addTasks("Eat");
myTodo.listAllTasks;
myTodo.deleteTasks("Eat");
myTodo.listAllTasks;