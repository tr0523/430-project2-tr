const models = require('../models');
const Account = models.Account;

const settingsPage = (req,res) => {
    return res.render('settings');
};

const settings = (req,res) => {
    return res.status(404).json({error: 'Page not found!'});
};

module.exports = {
    settings,
    settingsPage
};