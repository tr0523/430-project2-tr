const models = require('../models');
const Account = models.Account;

//Renders the settings page
const settingsPage = (req,res) => {
    return res.status(200).render('settings');
};

//Generates a hash for the new password, changes it to be
//user's password, and reloads the page
const passwordChange = async (req,res) => { 
    const newPassword = req.body.pass;

    try{
        const hash = await Account.generateHash(newPassword);

        const query = {username: req.session.account.username};

        await Account.find(query).findOneAndUpdate(query,{password:`${hash}`});


        return res.status(200).json({redirect: '/settings'});
    } catch(err){
        console.log(err);
        return res.status(500).json({error: 'An error occurred changing the password!'});
    }
};

//Updates if the user is in plus mode or not, and reloads the page
const plusStatusChange = async (req,res) => { 
    const newStatus = req.body.plusStatus;

    try{
        const query = {username: req.session.account.username};
        await Account.find(query).findOneAndUpdate(query,{plusMode:`${newStatus}`});

        return res.status(200).json({redirect: '/settings'});
    } catch(err){
        console.log(err);
        return res.status(500).json({error: 'An error occurred changing the plus status!'});
    }
};

//Updates the user's choice of color, and reloads the page
const colorDetailsChange = async (req,res) => { 
    const newColor = req.body.newColor;

    try{
        const query = {username: req.session.account.username};
        await Account.find(query).findOneAndUpdate(query,{detailColor:`${newColor}`});

        return res.status(200).json({redirect: '/settings'});
    } catch(err){
        console.log(err);
        return res.status(500).json({error: 'An error occurred changing the color!'});
    }
};

//Retrieves the user's account
const getAccount = async (req,res) => {
    try{
        const query = {username: req.session.account.username};
        const docs = await Account.find(query).lean().exec();
        console.log(docs);
        
        return res.status(200).json({account: docs});
    } catch(err){
        console.log(err);
        return res.status(500).json({error: 'Error retrieving account!'});
    }
};

//Retrieves the user's chosen color
const getColor = async (req,res) => {
    try{
        const query = {username: req.session.account.username};
        const account = await Account.find(query).lean().exec();
        
        return res.status(200).json({color: account.detailColor});
    } catch(err){
        console.log(err);
        return res.status(500).json({error: 'Error retrieving color!'});
    }
};

module.exports = {
    settingsPage,
    passwordChange,
    plusStatusChange,
    colorDetailsChange,
    getAccount,
    getColor
};