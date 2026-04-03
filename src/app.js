const express = require('express');
const taskRoutes = require('./routes/taskRoutes');

const app = express();


app.use(express.json());


app.use('/api/tasks', taskRoutes);


app.use((req, res, next) => {
    res.status(404).json({ error: 'Route not found' });
});

module.exports = app;