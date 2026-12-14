const controllers = require('./controllers');
const mid = require('./middleware')

//Directs the user to the right method based on their request
const router = (app) => {
    app.get('/getTasks', mid.requiresLogin, controllers.Task.getTasks);

    app.get('/login', mid.requiresSecure, mid.requiresLogout, controllers.Account.loginPage);
    app.post('/login', mid.requiresSecure, mid.requiresLogout, controllers.Account.login);

    app.post('/signup', mid.requiresSecure, mid.requiresLogout, controllers.Account.signup);

    app.get('/logout', mid.requiresLogin, controllers.Account.logout);

    app.get('/maker', mid.requiresLogin, controllers.Task.makerPage);
    app.post('/maker', mid.requiresLogin, controllers.Task.makeTasks);

    app.post('/mover', mid.requiresLogin, controllers.Task.moveTasks);

    app.get('/complete', mid.requiresLogin, controllers.Complete.completePage);

    app.get('/settings', mid.requiresLogin, controllers.Settings.settingsPage);
    app.post('/changePassword', mid.requiresLogin, controllers.Settings.passwordChange);
    app.post('/changePlusStatus', mid.requiresLogin, controllers.Settings.plusStatusChange);
    app.get('/getAccount', mid.requiresLogin, controllers.Settings.getAccount);
    app.post('/changeColor', mid.requiresLogin, controllers.Settings.colorDetailsChange);
    app.get('/getColor', mid.requiresLogin, controllers.Settings.getColor);

    app.get('/', mid.requiresSecure, mid.requiresLogout, controllers.Account.loginPage);

    //The '/*wild' phrase was gotten from https://github.com/IGM-RichMedia-at-RIT/basic-socket-io-done/blob/master/server/router.js
    //checkpoint
    app.get('/*wild', mid.requiresSecure, mid.requiresLogout, controllers.Account.loginPage);
};

module.exports = router;