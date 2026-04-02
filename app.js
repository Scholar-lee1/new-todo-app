require('dotenv').config();
const express = require('express')
const cors = require('cors')
const app = express()

app.use(express.json()) 
app.use(cors()) 


let todos = [ 
    // In-Memory Data:Array of object
    { id: 1, title: 'Finish week 4 Slides', completed: false,},
    { id: 2, title: 'Deploy API (TODAY!)', completed: false, }
];


//GET All
app.get('/todos', (req, res) => {
    res.status(200).json(todos);
})


//POST New
app.post('/todos', (req, res) => {
    // validate if (!req.body.task) return res.status(400).json({ error: 'Task needed!' });
    const task = req.body.task;
    if (!task) {
        return res.status(400).json({ error: 'Task is required!' });
    }
    const newTodo = {
        id: todos.length + 1,
        title: task,
        completed: false,
    };
    todos.push(newTodo);
    res.status(201).json(newTodo); //Echo new one
});


app.get('/todos', (req, res) => {
    res.send('Todo API is ready')
})


//GET One
app.get('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find(t => t.id === id);
    if (!todo) {
        return res.status(404).json({ error: 'Todo not found' });
    }
    res.status(200).json(todo);
});


//PATCH Updates
app.patch('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find(t => t.id === id);
    if (!todo) {
        return res.status(404).json({ error: 'Todo not found' });
    }
    Object.assign(todo, req.body);
    res.status(200).json(todo);
});


// DELETE
app.delete('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const lenbefore = todos.length;
    todos = todos.filter(t => t.id !== id);
    if (todos.length === lenbefore) {
        return res.status(404).json({ error: 'Not found' });
    }
    res.status(204).send(); 
});


const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log('API is live on ${PORT}')
})