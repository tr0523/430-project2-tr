const { changePassword } = require('../../client/helper');
const models = require('../models');
const Account = models.Account;

const settingsPage = (req,res) => {
    return res.render('settings');
};

const settings = (req,res) => {
    return res.status(404).json({error: 'Page not found!'});
};

const passwordChange = async (req,res) => { 
    const newPassword = req.body.pass;
    

    try{
        const hash = await Account.generateHash(newPassword);

        const target = req.session.account.password;
        const query = {username: req.session.account.username};
        console.log(query);
        console.log(target);
        const docs = await Account.find(query).findOneAndUpdate(query,{password:`${hash}`});


        return res.status(200).json({docs});
    } catch(err){
        console.log(err);
        return res.status(500).json({error: 'An error occurred changing the password!'});
    }
};

module.exports = {
    settings,
    settingsPage,
    passwordChange
};