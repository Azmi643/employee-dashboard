require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const User = require('./models/User');
const Employee = require('./models/Employee');

const app = express();

app.use(express.json());
app.use(cors());

// --- AUTH MIDDLEWARE ---
const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    
    if (!token) return res.status(403).json({ message: "No token provided" });

    jwt.verify(token, process.env.JWT_SECRET || 'secret', (err, decoded) => {
        if (err) return res.status(401).json({ message: "Unauthorized" });
        req.user = decoded;
        next();
    });
};

// --- AUTH ROUTES ---
app.post('/login', async (req, res) => {
    const { role, employeeId, password } = req.body;
    try {
        let user = (role === 'Admin') 
            ? await User.findOne({ name: employeeId }) 
            : await Employee.findOne({ employeeId: employeeId });

        if (user && user.password === password) {
            const token = jwt.sign({ id: user._id, role }, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });
            res.json({ token, role });
        } else {
            res.status(401).json({ message: "Invalid Credentials" });
        }
    } catch (err) {
        res.status(500).json({ message: "Server Error" });
    }
});

// --- EMPLOYEE DATA ROUTES ---

// 1. Fetch all employees for the dashboard table
app.get('/employees', verifyToken, async (req, res) => {
    try {
        const employees = await Employee.find({});
        res.json(employees);
    } catch (err) {
        res.status(500).json({ message: "Server Error", error: err.message });
    }
});

// 2. Add a new employee
app.post('/employees', verifyToken, async (req, res) => {
    try {
        const newEmployee = new Employee(req.body);
        await newEmployee.save();
        res.status(201).json(newEmployee);
    } catch (err) {
        res.status(400).json({ message: "Error saving employee", error: err.message });
    }
});

// --- SERVER CONFIG ---
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://azminewcute05_db_user:qazDlnmjQrluofwL@cluster0.wmwcyq0.mongodb.net/Newpro?retryWrites=true&w=majority';

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log("Connected to MongoDB successfully");
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch(err => console.error("DB Error:", err));