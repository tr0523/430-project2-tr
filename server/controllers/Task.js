const models = require('../models');
const Task = models.Task;

const makerPage = async (req,res) => {
    return res.render('app');
};

const makeTasks = async (req,res) => { 

    if(!req.body.title || !req.body.dueDate || !req.body.description){
        return res.status(400).json({error: 'Name, age, and rank are required!'});
    }

    const taskData = {
        title : req.body.title,
        dueDate : req.body.dueDate,
        description : req.body.description,
        done : req.body.done,
        owner : req.session.account._id,
    }

    try{
        const newTask = new Task(taskData);
        await newTask.save();
        return res.status(201).json({title: newTask.title, dueDate: newTask.dueDate, description: newTask.description, done: newTask.done});
    } catch(err){
        console.log(err);
        if(err.code === 11000){
            return res.status(400).json({error: 'Task already exists!'});
        }
        return res.status(500).json({error: 'An error occurred making task!'});
    }
};

const getTasks = async (req,res) => {
    try{
        const query = {owner: req.session.account._id};
        const docs = await Task.find(query).select('title dueDate description done').lean().exec();
        
        return res.json({tasks: docs});
    } catch(err){
        console.log(err);
        return res.status(500).json({error: 'Error retrieving tasks!'});
    }
};

module.exports = {
    makerPage,
    makeTasks,
    getTasks,
};