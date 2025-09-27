const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const rateLimit = require('express-rate-limit');
const helmet=require('helmet')
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const dotenv = require('dotenv');
//const cors = require('cors');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
//app.use(cors());
app.use(express.json());
app.use(helmet())

const limiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	limit: 3,
	standardHeaders: 'draft-8',
	legacyHeaders: false,
	ipv6Subnet: 56,
});
app.use(limiter);

// DB Connection
async function connection() {
	await mongoose.connect(process.env.MONGODBURL);
}

// Schemas & Models
const productSchema = new mongoose.Schema({
	name: { type: String, required: true },
	price: { type: Number, required: true },
	qty: { type: Number, required: true },
	image: { type: String, required: true }
});

const Product = mongoose.model('products', productSchema);

const userSchema = new mongoose.Schema({
	username: { type: String, required: true, unique: true },
	password: { type: String, required: true },
	email: { type: String, required: true }
});

const User = mongoose.model('users', userSchema);

// Status
app.get('/', (req, res) => {
	res.send("Server is active.");
});

// Add product
app.post('/products', async (req, res) => {
	try {
		const { name, price, image, qty } = req.body;
		await Product.create({ name, price, image, qty });
		res.status(201).json({ message: "Product Added Successfully" });
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
});

// Get all products
app.get('/products', async (req, res) => {
	try {
		const products = await Product.find();
		res.status(200).json({ products });
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
});

// Register user
app.post('/register', async (req, res) => {
	try {
		const { username, password, email } = req.body;
		const user = await User.findOne({ username });
		if (user) return res.json({ message: "User already exists" });

		const hashpassword = await bcrypt.hash(password, 10);
		await User.create({ username, password: hashpassword, email });

		res.json({ message: "Registration Successful" });
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
});

// Login user
app.post('/login', async (req, res) => {
	try {
		const { username, password } = req.body;
		const user = await User.findOne({ username });
		if (!user) return res.json({ message: "User Not Found" });

		const authUser = await bcrypt.compare(password, user.password);
		if (!authUser) return res.json({ message: "Invalid Credentials" });

		const secret = process.env.JWT_SECRET;
		const token = jwt.sign({ user: username }, secret, { expiresIn: '1h' });

		res.json({ message: "Login Successfully", token });
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
});

// Delete product
app.delete('/product', async (req, res) => {
	try {
		const { _id } = req.body;
		await Product.findByIdAndDelete(_id);
		res.json({ message: "Product Deleted Successfully" });
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
});

// Update product
app.put('/products', async (req, res) => {
	try {
		const { _id, ...updateFields } = req.body;
		await Product.findByIdAndUpdate(_id, updateFields);
		res.json({ message: "Product Updated Successfully" });
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
});

// Send email
const transporter = nodemailer.createTransport({
	service: 'gmail',
	auth: {
		user: process.env.GMAIL_USER,
		pass: process.env.GMAIL_APP_PASSWORD
	}
});

app.post('/send-email', async (req, res) => {
	try {
		const { to, subject, html } = req.body;

		const mailOptions = {
			from: process.env.GMAIL_USER,
			to,
			subject,
			html
		};

		await transporter.sendMail(mailOptions);
		res.json({ message: "Email sent successfully" });
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
});

// Start server
app.listen(port, async () => {
	console.log(`Server is running on port ${port}`);
	await connection();
	console.log('DB is connected');
});




//GET Request
app.get('/userdetails',function(req,res){
   let age=req.query.age;
   let location=req.query.location;
    res.json({
        message:`This person age is ${age} and his/her location is ${location}`
    })
})
