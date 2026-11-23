const helper = require('./helper.js');
const React = require('react');
const {useState, useEffect} = React;
const {createRoot} = require('react-dom/client');

const handleTask = (e, onTaskAdded) => {
    e.preventDefault();
    helper.hideError();

    const title = e.target.querySelector('#taskTitle').value;
    const dueDate = e.target.querySelector('#taskDueDate').value;
    const description = e.target.querySelector('#taskDescription').value;
    const done = e.target.querySelector('#taskDone').value;

    if(!title || !dueDate || !description) {
        helper.handleError('All fields are required');
        return false;
    }

    helper.sendPost(e.target.action, {title,dueDate,description,done}, onTaskAdded);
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
            <input id="taskDone" type="checkbox" min="0" name="done" />
            <input className="makeTaskSubmit" type="submit" value="Make Task"/>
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
        if(task.done != "on"){
            return (
            <div key={task.id} className="task">
                <img src="/assets/img/domoface.jpeg" alt="domo face" className="domoFace" />
                <h3 className="taskTitle">Name: {task.title}</h3>
                <h3 className="taskDueDate">Due Date: {task.dueDate}</h3>
                <h3 className="taskDescription">Description: {task.description}</h3>
                <h3 className="taskDone">Completed: {task.done}</h3>
            </div>
        );
        }
    });

    return(
        <div className="taskList">
            {taskNodes}
        </div>
    );
};

const App = () => {
    const [reloadTasks, setReloadTasks] = useState(false);

    return (
        <div>
            <div id="makeTasks">
                <TaskForm triggerReload={() => setReloadTasks(!reloadTasks)} />
            </div>
            <div id="tasks">
                <TaskList tasks={[]} reloadTasks={reloadTasks} />
            </div>
        </div>
    );
};

const init = () => {
    const root = createRoot(document.getElementById('app'));
    root.render(<App />);
};

window.onload = init;