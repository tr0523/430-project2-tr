const models = require('../models');
const Account = models.Account;

//Renders the login page
const loginPage = (req,res) => {
    return res.status(200).render('login');
};

//Logs the user out and redirects them to the login page
const logout = (req,res) => {
    req.session.destroy();
    return res.status(200).redirect('/');
};

//Checks if the user has input both a username and a password,
//authenticates their input, creates an session, and redirects
//them to the incomplete task page
const login = (req,res) => {
    const username = `${req.body.username}`;
    const pass = `${req.body.pass}`;

    if(!username || !pass){
        return res.status(400).json({error: 'All fields are required!'});
    }

    return Account.authenticate(username, pass, (err,account) => {
        if(err || !account) {
            return res.status(401).json({error: 'Wrong username or password!'});
        }

        req.session.account = Account.toAPI(account);

        return res.status(200).json({redirect: '/maker'});
    });
};

//Checks if the user has input both a username once and a password twice,
//checks that the passwords match, creates an account and a session, and redirects
//them to the incomplete task page
const signup = async (req,res) => {
  const username = `${req.body.username}`;
  const pass = `${req.body.pass}`;
  const pass2 = `${req.body.pass2}`;  

  if(!username || !pass || !pass2){
    return res.status(400).json({error: 'All fields are required!'});
  }

  if(pass !== pass2){
    return res.status(400).json({error: 'Passwords do not match!'});
  }

  try{
    const hash = await Account.generateHash(pass);
    const newAccount = new Account({username, password:hash});
    await newAccount.save();
    req.session.account = Account.toAPI(newAccount);
    return res.status(201).json({redirect: '/maker'});
  } catch(err){
    console.log(err);
    if(err.code === 11000){
        return res.status(400).json({error: 'Username already in user!'});
    }
    return res.status(500).json({error: 'An error occurred!'});
  }
};

module.exports = {
    loginPage,
    login,
    logout,
    signup,
};