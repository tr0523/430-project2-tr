const helper = require('./helper.js');
const React = require('react');
const {useState, useEffect} = React;
const {createRoot} = require('react-dom/client');

var reloadingFromServer = false;

//Handles the password changing process
//If the user has input a password twice
//and both entries of the password are the same,
//passes them along to be authenticated and change the account's password.
//If not, passes along an error message.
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

    helper.postData(e.target.action, {pass}, onPasswordChange);
    
    return false;
}

//Handles changing whether or not the user is in plus mode based on
//their input, and passes along their input so their status can be
//updated.
const handlePlusMode = (e, onPlusChange) => {
    e.preventDefault();
    helper.hideError();

    const plusStatus = e.target.querySelector('#plusActive').checked;

    helper.postData(e.target.action, {plusStatus}, onPlusChange);
    
    return false;
}

//Handles changing the user's choice of color
//Passes along their input color to change their color customization
const handleColorChange = (e, onColorChange) => {
    e.preventDefault();
    helper.hideError();

    const newColor = e.target.querySelector('#detailColor').value;

    helper.postData(e.target.action, {newColor}, onColorChange);
    
    return false;
}

//The form to change your password.
//The user can input a password and a password again.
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
            <input className="formSubmit" id="submitPasswordChange" type="submit" value="Change Password"/>
        </form>
    );
};

//The form to change to or from plus mode, with a check box as input
//Also shows the previous status choice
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
            <input class="formSubmit" id="plusModeSubmit" type="submit" value="Activate"/>
        </form>
        );
        
    });

    return(
        <div className="plusCheckForm">
            {plusForm}
        </div>
    );
        
    
};

//A form to pick and submit a new color, if the user has plus mode.
//If not, tells them they can get color customization with plus mode
//Also shows the hex code of the previous color
const ColorSwapForm = (props) => {
    const [account, setAccount] = useState(props.account);

    useEffect(() => {
        const loadAccountFromServer = async () => {
            const response = await fetch('/getAccount');
            const data = await response.json();
            setAccount(data.account);
        };
        loadAccountFromServer();
    }, [props.reloadTasks]);

    //Found the color input here: https://www.w3schools.com/html/html_form_input_types.asp
    //checkpoint
    const colorForm = account.map(accountCheck =>{    
        if(accountCheck.plusMode){
            

            return (
            <form 
                onSubmit={(e) => handleColorChange(e,props.triggerReload)}
                action="/changeColor"
                method="POST"
                className="colorSwitchForm"
            >
                <p>Current Accent Color: {accountCheck.detailColor}</p>
                <label htmlFor="detailColor">New Accent Color: </label>
                <input id="detailColor" type="color" name="accentColor"/>
                <input class="formSubmit" id="colorChangeSubmit" type="submit" value="Swap Color"/>
            </form>
            );
        } else{
            return (
                <h3 className="colorSwitchForm" id="colorSwitchFormInactive">Color Customization can be unlocked with Plus Mode!</h3>
            );
        }
        
    });

    return(
        <div className="colorChangeForm">
            {colorForm}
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

//The page for the settings, with a password changing form,
//a form to switch to or from plus mode, and a form to do color 
//customization when in plus mode.
//Also loads the update to the color scheme.
const Settings = () => {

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
            </div>
            <div id="tasks">
                <PasswordChangeForm/>
                <PlusModeForm account={[]}/>
                <ColorSwapForm account={[]}/>
            </div>
        </div>
    );
};

//Initializes the settings page.
const init = () => {
    const root = createRoot(document.getElementById('settings'));
    root.render(<Settings />);
};

window.onload = init;