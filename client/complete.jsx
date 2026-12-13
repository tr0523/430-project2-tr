import { forEach } from 'underscore';

const helper = require('./helper.js');

const React = require('react');
const {useState, useEffect} = React;
const {createRoot} = require('react-dom/client');



const handleEditTask = (e, onTaskMoved) => {
    e.preventDefault();
    helper.hideError();

    const done = false;
    const createdDate = e.target.querySelector('.createdDate').innerHTML;

    helper.moveTask(e.target.action, {done,createdDate}, onTaskMoved);
    return false;
}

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
        if(task.done == "true"){
            return (
            <form key={task.createdDate}
            onSubmit={(e) => handleEditTask(e,props.triggerReload)}
            action="/mover"
            method="POST"
            className="task"
        >
            <h3 className="taskTitle" content={task.createdDate}>{task.title}</h3>
            <h3 className="taskDueDate">{task.dueDate}</h3>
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

const CompletePage = () => {
    const [reloadTasks, setReloadTasks] = useState(false);

    return (
        <div class="taskApp">
            <div class="sidebar">
                <nav>
                    <div class="navlink"><a href="/maker">Tasks</a></div>
                    <div class="navlink"><a href="/complete">Complete</a></div>
                    <div class="navlink"><a href="/settings">Settings</a></div>
                    <div class="navlink"><a href="/logout">Log out</a></div>
                </nav>
            </div>
            <div id="tasks">
                <TaskList tasks={[]} reloadTasks={reloadTasks} />
            </div>
        </div>
    );
};

const init = () => {

    const root = createRoot(document.getElementById('complete'));

    root.render(<CompletePage />);
};

window.onload = init;