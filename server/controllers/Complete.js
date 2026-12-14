const models = require('../models');
const Task = models.Task;

//Renders the page of completed tasks
const completePage = async (req,res) => {
    return res.status(200).render('complete');
};

//Retrieves the tasks from the server
const getTasks = async (req,res) => {
    try{
        const query = {owner: req.session.account._id};
        const docs = await Task.find(query).select('title dueDate Description done').lean().exec();
        
        return res.json({tasks: docs});
    } catch(err){
        console.log(err);
        return res.status(500).json({error: 'Error retrieving tasks!'});
    }
};

module.exports = {
    completePage,
    getTasks,
};