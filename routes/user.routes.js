const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const userModel = require('../models/user.model')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');


/* REGISTER ACOUNT FOR USER */
/* create honga esa /user/text */
router.get('/register', (req, res) => {
    res.render('register');
});

router.post('/register',
    body('username').trim().isLength({ min: 3 }),
    body('email').trim().isEmail().isLength({ min: 13 }),
    body('password').trim().isLength({ min: 5 }),
    async (req, res) => {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array(),
                message: 'Invalid data',
            });
        }

        const { username, email, password } = req.body;

        const hasPassword = await bcrypt.hash(password, 10)

        const newUser = await userModel.create({
            username,
            email,
            password: hasPassword,
        })

        res.json(newUser)


    });


/* LOGIN ACOUNT FOR USER */
router.get("/login", (req, res) => {
    res.render('login');
});


router.post("/login",
    body('email').trim().isEmail().isLength({ min: 13 }),
    body('password').trim().isLength({ min: 5 }),
    async (req, res) => {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                error: errors.array(),
                message: 'Invalid data'
            });
        }

        const { email, password } = req.body;

        const user = await userModel.findOne({
            email: email,
        });

        if (!user) {
            return res.status(400).json({
                message: 'email or password is incorrect'
            })
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                message: 'email or password is incorrect'
            });
        }

        const token = jwt.sign({
            userId: user._id,
            username: user.username,
            email: user.email,

        },
            process.env.JWT_SECRET,
        );

        res.cookie('token', token);

        res.send('Logged In');

        /* res.json({token}) */

    });


module.exports = router;