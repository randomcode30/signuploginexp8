const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const path = require('path');


router.get('/', (req, res) => {
    res.redirect('/login');
});


router.get('/signup', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'signup.html'));
});


router.post('/signup', async (req, res) => {
    const { username, password } = req.body;
    try {
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.send('User already exists. <a href="/signup">Try again</a>');
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({ username, password: hashedPassword });

        res.redirect('/login');
    } catch (err) {
        console.error(err);
        res.send('Error during signup');
    }
});


router.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'login.html'));
});


router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findOne({ username });
        if (!user) {
            return res.send('Invalid credentials. <a href="/login">Try again</a>');
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.send('Invalid credentials. <a href="/login">Try again</a>');
        }

        res.cookie('username', user.username, { httpOnly: true });
        res.redirect('/dashboard');
    } catch (err) {
        console.error(err);
        res.send('Error during login');
    }
});


router.get('/dashboard', (req, res) => {
    const { username } = req.cookies;
    if (!username) {
        return res.redirect('/login');
    }
    res.sendFile(path.join(__dirname, '..', 'views', 'dashboard.html'));
});


router.get('/logout', (req, res) => {
    res.clearCookie('username');
    res.redirect('/login');
});

module.exports = router;
