const helper = require('./helper.js');
const React = require('react');
const {createRoot} = require('react-dom/client');

//Handles the login process
//If the user has input a username and password,
//passes them along to be authenticated.
//If not, passes along an error
const handleLogin = (e) => {
    e.preventDefault();
    helper.hideError();

    const username = e.target.querySelector('#user').value;
    const pass = e.target.querySelector('#pass').value;

    if(!username || !pass) {
        helper.handleError('Username or password is empty');
        return false;
    }

    helper.sendPost(e.target.action, {username, pass});
    return false;
}

//Handles the sign-up process
//If the user has input a username once and a password twice
//and both entries of the password are the same,
//passes them along to be authenticated and make a new account.
//If not, passes along an error message.
const handleSignup = (e) => {
    e.preventDefault();
    helper.hideError();

    const username = e.target.querySelector('#user').value;
    const pass = e.target.querySelector('#pass').value;
    const pass2 = e.target.querySelector('#pass2').value;

    if(!username || !pass || !pass2) {
        helper.handleError('All fields are required!');
        return false;
    }

    if(pass !== pass2) {
        helper.handleError('Passwords do not match!');
        return false;
    }

    helper.sendPost(e.target.action, {username, pass, pass2});
    return false;
}

//Updates the color of the details on the page to match the user's choices.
const colorCheck = () => {
    //Learned how to change css variables from javascript files here: https://www.w3schools.com/css/css3_variables_javascript.asp
    //checkpoint
    var page = document.querySelector(':root');
    var newColor = "#bbe1ff";
    page.style.setProperty('--accent-color', newColor);
};

//The form to log in.
//The user can input a username and password.
const LoginWindow = (props) => {
    return (
        <form id="loginForm"
        name="loginForm"
        onSubmit={handleLogin}
        action="/login"
        method="POST"
        className="mainForm"
        >
            <label htmlFor="username">Username: </label>
            <input id="user" type="text" name="username" placeholder="username" />
            <label htmlFor="pass">Password: </label>
            <input id="pass" type="password" name="pass" placeholder="password" />
            <input className="formSubmit" type="submit" value="Sign in"/>
            
        </form>
    );
};

//The form to sign up.
//The user can input a username, a password, and a password again.
const SignupWindow = (props) => {
    return (
        <form id="signupForm"
        name="signupForm"
        onSubmit={handleSignup}
        action="/signup"
        method="POST"
        className="mainForm"
        >
            <label htmlFor="username">Username: </label>
            <input id="user" type="text" name="username" placeholder="username" />
            <label htmlFor="pass">Password: </label>
            <input id="pass" type="password" name="pass" placeholder="password" />
            <label htmlFor="pass">Password: </label>
            <input id="pass2" type="password" name="pass2" placeholder="retype password" />
            <input className="formSubmit" type="submit" value="Sign up"/>
            
        </form>
    );
};

//Initializes the page for logging in or signing up.
//Also loads the update to the color scheme.
const init = () => {
    const loginButton = document.getElementById('loginButton');
    const signupButton = document.getElementById('signupButton');

    const root = createRoot(document.getElementById('content'));
    colorCheck();
    
    loginButton.addEventListener('click', (e) => {
        e.preventDefault();
        root.render( <LoginWindow />);
        return false;
    });

    signupButton.addEventListener('click', (e) => {
        e.preventDefault();
        root.render( <SignupWindow />);
        return false;
    });

    root.render( <LoginWindow />);
};

window.onload = init;