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

const handlePlusMode = (e, onPlusChange) => {
    e.preventDefault();
    helper.hideError();

    const plusStatus = e.target.querySelector('#plusActive').checked;


    //Probably base this off of the move task code??
    //checkpoint
    helper.changePlusStatus(e.target.action, {plusStatus}, onPlusChange);
    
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


const PlusModeForm = (props) => {
    const [account, setAccount] = useState(props.account);

    useEffect(() => {
        const loadAccountFromServer = async () => {
            const response = await fetch('/getAccount');
            const data = await response.json();
            setAccount(data.account);
        };
        loadAccountFromServer();
    }, [props.reloadTasks]);
        //Edit default checked to correspond to user status
        //checkpoint

    var isPlus = "off";
    if(account.plusMode == true){
        isPlus = "on";
    }
    console.log(account);

    const plusForm = account.map(plusCheck =>{        
          return (
            <form 
            onSubmit={(e) => handlePlusMode(e,props.triggerReload)}
            action="/changePlusStatus"
            method="POST"
            className="plusForm"
        >
            <label htmlFor="plusModeActive">Plus Mode (Paid): </label>
            <input id="plusActive" type="checkbox" defaultChecked={plusCheck.plusMode} value={plusCheck.plusMode} name="plusModeActive" />
            <input className="plusModeSubmit" type="submit" value="Activate"/>
        </form>
        );
        
    });

    return(
        <div className="plusCheckForm">
            {plusForm}
        </div>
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
                <PlusModeForm account={[]}/>
            </div>
        </div>
    );
};

const init = () => {
    const root = createRoot(document.getElementById('settings'));
    root.render(<Settings />);
};

window.onload = init;