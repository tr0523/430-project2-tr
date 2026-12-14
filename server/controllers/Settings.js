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

        const docs = await Account.find(query).findOneAndUpdate(query,{password:`${hash}`});


        return res.json({redirect: '/settings'});
    } catch(err){
        console.log(err);
        return res.status(500).json({error: 'An error occurred changing the password!'});
    }
};

const plusStatusChange = async (req,res) => { 
    const newStatus = req.body.plusStatus;
    

    try{
        const query = {username: req.session.account.username};
        const docs = await Account.find(query).findOneAndUpdate(query,{plusMode:`${newStatus}`});


        return res.json({redirect: '/settings'});
    } catch(err){
        console.log(err);
        return res.status(500).json({error: 'An error occurred changing the plus status!'});
    }
};

//colorDetailsChange
const colorDetailsChange = async (req,res) => { 
    const newColor = req.body.newColor;
    

    try{
        const query = {username: req.session.account.username};
        const docs = await Account.find(query).findOneAndUpdate(query,{detailColor:`${newColor}`});


        return res.json({redirect: '/settings'});
    } catch(err){
        console.log(err);
        return res.status(500).json({error: 'An error occurred changing the color!'});
    }
};

const getAccount = async (req,res) => {
    try{
        const query = {username: req.session.account.username};
        const docs = await Account.find(query).lean().exec();
        console.log(docs);
        
        return res.json({account: docs});
    } catch(err){
        console.log(err);
        return res.status(500).json({error: 'Error retrieving tasks!'});
    }
};

const getColor = async (req,res) => {
    try{
        const query = {username: req.session.account.username};
        const account = await Account.find(query).lean().exec();
        console.log(account.detailColor);
        
        return res.json({color: account.detailColor});
    } catch(err){
        console.log(err);
        return res.status(500).json({error: 'Error retrieving tasks!'});
    }
};

module.exports = {
    settings,
    settingsPage,
    passwordChange,
    plusStatusChange,
    colorDetailsChange,
    getAccount,
    getColor
};