const mongoose = require('mongoose');
const _ = require('underscore');

const setTitle = (title) => _.escape(title).trim();
const setDescription = (description) => _.escape(description).trim();

const TaskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        set: setTitle,
    },
    dueDate: {
        type: Date,
        min: 0,
        required: true,
    },
    description: {
        type: String,
        required: true,
        trim: true,
        set: setDescription,
    },
    done: {
        type: String,
        required: true,
        default: false,
    },
    owner: {
        type: mongoose.Schema.ObjectId,
        required: true,
        ref: 'Account',
    },
    createdDate: {
        type: Date,
        default: Date.now,
    },
});

TaskSchema.statics.toAPI = (doc) => ({
    title: doc.title,
    dueDate: doc.dueDate,
    description: doc.description,
    done: doc.done,
});

const TaskModel = mongoose.model('Task', TaskSchema);
module.exports = TaskModel;