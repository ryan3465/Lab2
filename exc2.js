var Tasks = /** @class */ (function () {
    function Tasks() {
        this.myTasks = [];
    }
    Tasks.prototype.addTasks = function (task) {
        this.myTasks.push(task);
        console.log("String added");
        return this.myTasks.length;
    };
    Tasks.prototype.listAllTasks = function () {
        for (var i = 0; i < this.myTasks.length; i++) {
            console.log("Task: " + this.myTasks[i] + " is in my tasks list");
        }
    };
    Tasks.prototype.deleteTasks = function (task) {
        var index = this.myTasks.indexOf(task);
        if (index === -1) {
            console.log(task + " is not in the array");
        }
        else {
            this.myTasks.splice(index, 1);
            console.log("Deletion completed");
        }
        return this.myTasks.length;
    };
    return Tasks;
}());
var myTodo = new Tasks();
myTodo.addTasks("Eat");
myTodo.listAllTasks;
myTodo.deleteTasks("Eat");
myTodo.listAllTasks;
