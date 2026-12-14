const helper = require('./helper.js');
const React = require('react');
const {useState, useEffect} = React;
const {createRoot} = require('react-dom/client');

var showOverdue = true;
var showUpcoming = true;
var reloadingFromServer = false;

//Handles the process of creating a task
//If the user has input a title, due date, and description,
//passes them and the completion status along to be made into a task.
//If not, passes along an error
const handleTask = (e, onTaskAdded) => {
    e.preventDefault();
    helper.hideError();

    const title = e.target.querySelector('#taskTitle').value;
    const dueDate = e.target.querySelector('#taskDueDate').value;
    const description = e.target.querySelector('#taskDescription').value;
    const done = e.target.querySelector('#taskDone').checked;
    reloadingFromServer = true;

    if(!title || !dueDate || !description) {
        helper.handleError('All fields are required');
        return false;
    }

    helper.sendPost(e.target.action, {title,dueDate,description,done}, onTaskAdded);
    return false;
}

//Handles when the completion status of tasks need to be edited
//Passes on the new completion status and the created date of the task 
const handleEditTask = (e, onTaskMoved) => {
    e.preventDefault();
    helper.hideError();

    const done = true;
    const createdDate = e.target.querySelector('.createdDate').innerHTML;
    reloadingFromServer = true;

    helper.postData(e.target.action, {done,createdDate}, onTaskMoved);
    
    return false;
}

//Handles when the tasks need to be sorted
//Updates the showOverdue and showUpcoming variables based on input
//Then passes along the method to reload the tasks 
const handleSort = (e, onTaskSorted) => {
    e.preventDefault();
    helper.hideError();

    showOverdue = e.target.querySelector('#showOverdue').checked;
    showUpcoming = e.target.querySelector('#showUpcoming').checked;

    helper.sortTaskReload(onTaskSorted);
    return false;
}

//The form to create a task
//The user can input a title for it, a description, a due date, 
//and a completion status
const TaskForm = (props) => {
    return(
        <form id="taskForm"
            onSubmit={(e) => handleTask(e,props.triggerReload)}
            name="taskForm"
            action="/maker"
            method="POST"
            className="taskForm"
        >
            <label htmlFor="name">Name: </label>
            <input id="taskTitle" type="text" name="title" placeholder="Task Title" />
            <label htmlFor="description">Description: </label>
            <input id="taskDescription" type="text" name="description" placeholder="Description" />
            <label htmlFor="dueDate">Due Date: </label>
            <input id="taskDueDate" type="date" min="0" name="dueDate" />
            <label htmlFor="done">Completed: </label>
            <input id="taskDone" type="checkbox" name="done" />
            <input className="makeTaskSubmit" id="formSubmit" type="submit" value="Make Task"/>
        </form>
    );
};

//The form to select how the tasks will be sorted, based on if they are overdue or upcoming
const SortForm = (props) => {
    return(
        <form id="sortForm"
            onSubmit={(e) => handleSort(e,props.triggerReload)}
            name="sortForm"
            action="/sorter"
            className="sortForm"
        >
            <label htmlFor="overdueShow">Show Overdue: </label>
            <input id="showOverdue" type="checkbox" defaultChecked="true" name="overdueShow" />
            <label htmlFor="upcomingShow">Show Upcoming: </label>
            <input id="showUpcoming" type="checkbox" defaultChecked="true" name="upcomingShow" />
            <input className="sortTaskSubmit" id="formSubmit" type="submit" value="Filter"/>
        </form>
    );
};

//The list of tasks
//Loads the tasks from the server
//Checks if the list is empty and displays an empty list if so
//If there are task, displays them if they are incomplete and
//match the current sorting parameters.
const TaskList = (props) => {
    const [tasks, setTasks] = useState(props.tasks);

    useEffect(() => {
        //Loads the tasks from the server
        const loadTasksFromServer = async () => {
            const response = await fetch('/getTasks');
            const data = await response.json();
            setTasks(data.tasks);
        };
        loadTasksFromServer();
    }, [props.reloadTasks]);

    //Loads the tasks from the server
    const loadTasksFromServer = async () => {
            const response = await fetch('/getTasks');
            const data = await response.json();
            setTasks(data.tasks);
        };

    if(reloadingFromServer){
        loadTasksFromServer();
        reloadingFromServer = false;
    }
    

    const test = tasks ?? "EMPTY";
    var taskListLength = 0;
    if(test != "EMPTY"){
        taskListLength = tasks.length;
    }

    if(taskListLength === 0){
        return(
            <div className="taskList">
                <h3 className="emptyTaskList">No Tasks Yet!</h3>
            </div>
        );
    }

    //Maps each of the tasks to display, if they are incomplete and
    //match the current sorting parameters
    const taskNodes = tasks.map(task =>{
        var currentTime = Date.now();
        
        //Found Date.parse() from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/parse
        //checkpoint
        if((task.done != "true") && (((showOverdue) && (Date.parse(task.dueDate) <= currentTime)) || ((showUpcoming) && (Date.parse(task.dueDate) >= currentTime)))){
            return (
            <form key={task.createdDate}
            onSubmit={(e) => handleEditTask(e,props.triggerReload)}
            action="/mover"
            method="POST"
            className="task"
        >
            <h3 className="taskTitle" content={task.createdDate}>{task.title}</h3>
            <h3 className="taskDueDate">{task.dueDate.substring(0,10)}</h3>
            <h3 className="taskDescription">{task.description}</h3>
            <h3 className="taskDone">Incomplete</h3>
            <input className="checkTaskSubmit" type="submit" value="Check"/>
            <h3 className="createdDate" value={task.createdDate}>{task.createdDate}</h3>
        </form>
        );
        }
    });

    return(
        <div className="taskList">
            {taskNodes}
        </div>
    );
};

//Updates the color of the details on the page to match the user's choices.
const ColorCheck = (props) => {
    const [account, setAccount] = useState(props.account);

    useEffect(() => {
        const loadAccountFromServer = async () => {
            const response = await fetch('/getAccount');
            const data = await response.json();
            setAccount(data.account);
        };
        loadAccountFromServer();
    }, [props.reloadTasks]);

    account.map(accountCheck =>{
        //Learned how to change css variables from javascript files here: https://www.w3schools.com/css/css3_variables_javascript.asp
            //checkpoint
            var page = document.querySelector(':root');
            var newColor = accountCheck.detailColor;
            page.style.setProperty('--accent-color', newColor);
    });
    
    const placeholder = account.map(accountCheck =>{    
        return (
            <p></p>
            );
     });

    return(
        <div className="colorCheckPlaceholder">
            {placeholder}
        </div>
    );
};

//The page for the incompleted tasks, with a sidebar, a form to create tasks,
//the list of tasks, and a form to choose how they are sorted.
//Also loads the update to the color scheme.
const App = () => {
    const [reloadTasks, setReloadTasks] = useState(false);
    return (
        <div class="taskApp">
            <div class="sidebar">
                <nav>
                    <div class="navlink"><a href="/maker">Tasks</a></div>
                    <div class="navlink"><a href="/complete">Complete</a></div>
                    <div class="navlink"><a href="/settings">Settings</a></div>
                    <div class="navlink"><a href="/logout">Log out</a></div>
                    <ColorCheck account={[]} />
                </nav>
                <div id="makeTasks">
                    <TaskForm triggerReload={() => {setReloadTasks(!reloadTasks); }} />
                </div>
            </div>
            <div id="tasks">
                <TaskList tasks={[]} triggerReload={() => setReloadTasks(!reloadTasks)} />
            </div>

            <div id="sort">
                <SortForm triggerReload={() => setReloadTasks(!reloadTasks)} />
                <ColorCheck account={[]} />
            </div>
        </div>
    );
};

//Initializes the page of incompleted tasks
const init = () => {
    const root = createRoot(document.getElementById('app'));
    root.render(<App />);
};

window.onload = init;