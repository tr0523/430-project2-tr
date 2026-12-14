const models = require('../models');
const Task = models.Task;

//Retrieves the page of incomplete tasks
const makerPage = async (req,res) => {
    return res.render('app');
};

//Checks if the user has input a title, a due date, and a description,
//and creates and uploads a new task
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

//Retrieves the user's tasks
const getTasks = async (req,res) => {
    try{
        const query = {owner: req.session.account._id};
        const docs = await Task.find(query).select('title dueDate description done createdDate').lean().exec();
        
        return res.status(200).json({tasks: docs});
    } catch(err){
        console.log(err);
        return res.status(500).json({error: 'Error retrieving tasks!'});
    }
};

//Updates the completion status of a task
const moveTasks = async (req,res) => { 
    const taskData = {
        done : req.body.done,
        createdDate : req.body.createdDate,
    }

    const target = taskData.done;

    try{
        const query = {owner: req.session.account._id, createdDate: taskData.createdDate};

        const docs = await Task.find(query).findOneAndUpdate({done:`${!target}`},{done:`${target}`});
        return res.status(200).json({docs});
    } catch(err){
        console.log(err);
        return res.status(500).json({error: 'An error occurred moving the task!'});
    }

};

module.exports = {
    makerPage,
    makeTasks,
    moveTasks,
    getTasks,
};