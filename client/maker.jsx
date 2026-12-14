const helper = require('./helper.js');
const React = require('react');
const {useState, useEffect} = React;
const {createRoot} = require('react-dom/client');

var showOverdue = true;
var showUpcoming = true;
var reloadingFromServer = false;

const handleTask = (e, onTaskAdded) => {
    e.preventDefault();
    helper.hideError();

    const title = e.target.querySelector('#taskTitle').value;
    const dueDate = e.target.querySelector('#taskDueDate').value;
    const description = e.target.querySelector('#taskDescription').value;
    const done = e.target.querySelector('#taskDone').checked;
    console.log(done);
    reloadingFromServer = true;

    if(!title || !dueDate || !description) {
        helper.handleError('All fields are required');
        return false;
    }

    helper.sendPost(e.target.action, {title,dueDate,description,done}, onTaskAdded);
    return false;
}

const handleEditTask = (e, onTaskMoved) => {
    e.preventDefault();
    helper.hideError();

    const done = true;
    const createdDate = e.target.querySelector('.createdDate').innerHTML;
    reloadingFromServer = true;

    helper.moveTask(e.target.action, {done,createdDate}, onTaskMoved);
    
    return false;
}

const handleSort = (e, onTaskSorted) => {
    e.preventDefault();
    helper.hideError();

    showOverdue = e.target.querySelector('#showOverdue').checked;
    showUpcoming = e.target.querySelector('#showUpcoming').checked;

    helper.sortTaskReload(onTaskSorted);
    return false;
}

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

const TaskList = (props) => {
    const [tasks, setTasks] = useState(props.tasks);

    useEffect(() => {
        const loadTasksFromServer = async () => {
            const response = await fetch('/getTasks');
            const data = await response.json();
            setTasks(data.tasks);
        };
        loadTasksFromServer();
    }, [props.reloadTasks]);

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

    const taskNodes = tasks.map(task =>{
        var currentTime = Date.now();
        console.log(Date.parse(task.dueDate));
        console.log("???????????????????");
        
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
            console.log(page)
            console.log(accountCheck);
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

const init = () => {
    const root = createRoot(document.getElementById('app'));
    root.render(<App />);
    helper.colorChanger();
};

window.onload = init;