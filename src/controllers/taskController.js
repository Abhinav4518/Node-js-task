const Task = require('../models/taskModel');

const createTask = async (req, res) => {
    try {
        const { title, description, dueDate, category } = req.body;

        
        if (!title || title.trim() === '') {
            return res.status(400).json({ error: 'Task title cannot be empty' });
        }

        const task = await Task.create({ title, description, dueDate, category });
        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ error: 'Server error while creating task' });
    }
};


const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({});
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ error: 'Server error while fetching tasks' });
    }
};


const updateTask = async (req, res) => {
    try {
        const { title, description, dueDate, category } = req.body;
        
        if (title !== undefined && title.trim() === '') {
            return res.status(400).json({ error: 'Task title cannot be empty' });
        }

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            { title, description, dueDate, category },
            { new: true, runValidators: true } 
        );

        if (!task) {
            return res.status(404).json({ error: 'Task not found' });
        }

        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ error: 'Server error while updating task' });
    }
};


const markTaskCompleted = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ error: 'Task not found' });
        }

  
        if (task.completed) {
            return res.status(400).json({ error: 'Task is already marked as completed' });
        }

        task.completed = true;
        await task.save();

        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ error: 'Server error while completing task' });
    }
};


const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({ error: 'Task not found' });
        }

        res.status(200).json({ message: 'Task deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Server error while deleting task' });
    }
};

module.exports = {
    createTask,
    getTasks,
    updateTask,
    markTaskCompleted,
    deleteTask
};