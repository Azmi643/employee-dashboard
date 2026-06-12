const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Employee = require('../models/Employee');
const jwt = require('jsonwebtoken');

router.post('/login', async (req, res) => {
    const { role, employeeId, password } = req.body;
    if (![ 'Admin', 'Employee' ].includes(role)) {
        return res.status(400).json({ message: "Invalid role!" });
    }
    if (!employeeId || !password) {
        return res.status(400).json({ message: "All fields are required!" });
    }

    try {
        let user;
        // Role ke hisaab se sahi collection choose karo
        if (role === 'Admin') {
            user = await User.findOne({ name: employeeId });
        } else {
            user = await Employee.findOne({ employeeId: employeeId });
        }

        // Agar user nahi mila ya password match nahi hua
        if (!user || user.password !== password) {
            return res.status(401).json({ message: "Invalid Credentials!" });
        }

        // JWT Token Generate karo (Security ke liye)
        const token = jwt.sign(
            { id: user._id, role: role }, 
            process.env.JWT_SECRET, 
            { expiresIn: '1h' }
        );

        res.json({ token, role });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});


module.exports = router;