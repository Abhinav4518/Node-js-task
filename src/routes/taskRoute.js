const express = require('express');
const router = express.Router();
const {
    createTask,
    getTasks,
    updateTask,
    markTaskCompleted,
    deleteTask
} = require('../controllers/taskController');

router.route('/')
    .post(createTask)
    .get(getTasks);

router.route('/:id')
    .put(updateTask)
    .delete(deleteTask);


router.patch('/:id/complete', markTaskCompleted);

module.exports = router;