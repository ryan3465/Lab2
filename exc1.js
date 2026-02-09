var myTasks = [];
var addTask = function (task) {
    myTasks.push(task);
    console.log("String added");
    return myTasks.length;
};
function listAllTasks() {
    for (var i = 0; i < myTasks.length; i++) {
        console.log("Task: " + myTasks[i] + " is in my tasks list");
    }
}
var deleteTask = function (task) {
    var index = myTasks.indexOf(task);
    if (index === -1) {
        console.log(task + " is not in the array");
    }
    else {
        myTasks.splice(index, 1);
        console.log("Deletion completed");
    }
    return myTasks.length;
};
addTask("Work");
addTask("Eat");
listAllTasks();
deleteTask("Eat");
listAllTasks();
