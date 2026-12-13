const helper = require('./helper.js');
const React = require('react');
const {useState, useEffect} = React;
const {createRoot} = require('react-dom/client');

var showOverdue = true;
var showUpcoming = true;
var reloadingFromServer = false;

const handlePasswordChange = (e, onPasswordChange) => {
    e.preventDefault();
    helper.hideError();

    const pass = e.target.querySelector('#pass').value;
    const pass2 = e.target.querySelector('#pass2').value;

    if(!pass || !pass2) {
        helper.handleError('All fields are required!');
        return false;
    }

    if(pass !== pass2) {
        helper.handleError('Passwords do not match!');
        return false;
    }

    //Probably base this off of the move task code??
    //checkpoint
    helper.changePassword(e.target.action, {pass}, onPasswordChange);
    
    return false;
}

const handleEditTask = (e, onPasswordChange) => {
    e.preventDefault();
    helper.hideError();

    const done = true;
    const createdDate = e.target.querySelector('.createdDate').innerHTML;
    reloadingFromServer = true;

    helper.moveTask(e.target.action, {done,createdDate}, onPasswordChange);
    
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

const PasswordChangeForm = (props) => {
    return (
        <form id="passwordForm"
        name="passwordForm"
        onSubmit={handlePasswordChange}
        action="/changePassword"
        method="POST"
        className="mainForm"
        >
            <label htmlFor="pass">New Password: </label>
            <input id="pass" type="password" name="pass" placeholder="password" />
            <label htmlFor="pass">New Password: </label>
            <input id="pass2" type="password" name="pass2" placeholder="retype password" />
            <input className="formSubmit" type="submit" value="Change Password"/>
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
            <input className="sortTaskSubmit" type="submit" value="Filter"/>
        </form>
    );
};

const PlusModeForm = (props) => {
        //Edit default checked to correspond to user status
        //checkpoint
    return (
        <form
            onSubmit={(e) => handleEditTask(e,props.triggerReload)}
            action="/changePlusStatus"
            method="POST"
            className="plusForm"
        >
            <label htmlFor="plusModeActive">Plus Mode (Paid): </label>
            <input id="plusActive" type="checkbox" defaultChecked="false" name="plusModeActive" />
            <input className="plusModeSubmit" type="submit" value="Activate"/>
        </form>
    );
        
    
};

const Settings = () => {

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
                <PasswordChangeForm/>
                <PlusModeForm/>
            </div>
        </div>
    );
};

const init = () => {
    const root = createRoot(document.getElementById('settings'));
    root.render(<Settings />);
};

window.onload = init;