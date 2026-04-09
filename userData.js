const express = require('express');
const mongoose = require('mongoose');
const app = express();
mongoose.connect('mongodb://localhost:27017/userData')
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB', err));
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String
});
const Users = mongoose.model('User', userSchema);
const path = require('path');
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));
app.get('/', (_req, res) => {
    res.sendFile(path.join(__dirname, 'about.html'));
});
app.post('/users', async (req, res) => {
    const { name, email, password } = req.body;
    const user = new Users({ name, email, password });
    try {
        await user.save();
        res.status(201).json(user);
    } catch (err) {
        res.status(400).json({ error: 'Error creating user' });
    }
});
app.get('/users/search', async (req, res) => {
    try {
        const user = await Users.findOne({ name: new RegExp('^' + req.query.name + '$', 'i') });
        res.status(200).json(user);
    } catch (err) {
        res.status(400).json({ error: 'Error searching for user' });
    }
});
app.listen(3000, () => console.log('the server is running on http://localhost:3000'));