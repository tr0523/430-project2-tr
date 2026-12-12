const models = require('../models');
const Account = models.Account;

const notFoundPage = (req,res) => {
    return res.render('notFound');
};

const notFound = (req,res) => {
    return res.status(404).json({error: 'Page not found!'});
};

module.exports = {
    notFound,
    notFoundPage
};