"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.passwordReset = exports.logout = exports.newuser = exports.updatepassword = exports.login = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const db_1 = require("../model/db");
const email_1 = require("../model/email");
const bcrypt_1 = __importDefault(require("bcrypt"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const generatetoken = (req, res, userid) => __awaiter(void 0, void 0, void 0, function* () {
    const secretkey = 'adarshismotherfucker';
    console.log(secretkey);
    const token = jsonwebtoken_1.default.sign({ userid }, secretkey, { expiresIn: '1h' });
    res.cookie('token', token, { httpOnly: true, SameSite: true });
});
const newuser = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("asdfas");
    const { email, full_name, password, location } = req.body;
    if (!email || !full_name || !password || !location) {
        res.status(400).json({ message: "Please provide all fields" });
        return;
    }
    console.log('1');
    const user = yield db_1.client.query(`select * from user_table where email=$1`, [email]);
    if (user.rows.length > 0) {
        res.status(400).json({ message: "User already exists" });
        return;
    }
    console.log('2');
    const hashedpassword = yield bcrypt_1.default.hash(password, 10);
    const userdata = yield db_1.client.query(`insert into user_table (full_name,email,location,password) 
        values ($1,$2,$3,$4)
        RETURNING *
        `, [full_name, email, location, hashedpassword]);
    console.log('3');
    generatetoken(req, res, userdata.rows[0].user_id.toString());
    console.log('4');
    res.status(201).json({ message: "User created successfully", name: userdata.rows[0].full_name, email: userdata.rows[0].email, password: hashedpassword });
    return;
});
exports.newuser = newuser;
const login = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password } = req.body;
    if (!email || !password) {
        res.status(400).json({ message: "Please provide all fields" });
        return;
    }
    console.log('1');
    const user = yield db_1.client.query(`select * from user_table where email=$1`, [email]);
    if (user.rows.length === 0) {
        res.status(400).json({ message: "User does not exist" });
        return;
    }
    console.log('2');
    const isvaliduser = yield bcrypt_1.default.compare(password, user.rows[0].password);
    console.log(user.rows[0].password, password);
    if (!isvaliduser) {
        res.status(400).json({ message: "Invalid credentials" });
        return;
    }
    console.log('3');
    generatetoken(req, res, user.rows[0].user_id.toString());
    res.status(200).json({ message: "User logged in successfully", name: user.rows[0].full_name, email: user.rows[0].email });
    return;
});
exports.login = login;
const logout = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    res.clearCookie("token");
    res.status(200).json({ message: "User logged out successfully" });
    return;
});
exports.logout = logout;
const updatepassword = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const { email } = req.body;
    const user = yield db_1.client.query(`select * from user_table where email=$1`, [email]);
    if (user.rows.length === 0) {
        res.status(400).json({ message: "User does not exist" });
        return;
    }
    const secretkey = 'adarshismotherfucker';
    const token = jsonwebtoken_1.default.sign({ user_id: user.rows[0].user_id.toString() }, secretkey, { expiresIn: "15m" });
    const passwordResetLink = `https://movies-tickets/reset-password/${user.rows[0].user_id}/${token}`;
    const mailOptions = {
        from: process.env.EMAIL, // Sender's email
        to: user.rows[0].email, // Recipient's email
        subject: 'Password Reset', // Email subject
        text: token, // Email text content
        html: `<p>Hi ${user.rows[0].full_name},</p>

        <p>We received a password reset request for your account. Click the link below to set a new password:</p>

        <p><a href=${passwordResetLink} target="_blank">${passwordResetLink}</a></p>

        <p>If you didn't request this, you can ignore this email.</p>

        <p>Thanks,<br>
        movies ticket</p>` // html body
    };
    yield email_1.transporter.sendMail(mailOptions);
    res.status(200).json({ message: "Password reset link sent to your email" });
    return;
});
exports.updatepassword = updatepassword;
const passwordReset = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id, token } = req.params;
        const { password } = req.body;
        const user = yield db_1.client.query(`select * from user_table where user_id=$1`, [id]);
        if (user.rows.length == 0) {
            res.status(404).json({ message: "User not found" });
            return;
        }
        const decode = jsonwebtoken_1.default.verify(token, process.env.jwt_secret);
        if (!decode) {
            res.status(401).json({ message: "Invalid token" });
            return;
        }
        const hashedpassword = yield bcrypt_1.default.hash(password, 10);
        const query = yield db_1.client.query(`update user_table set password=$1 where user_id=$2`, [hashedpassword, id]);
        res.status(200).json({ message: "Password reset successfully" });
        return;
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error" });
        return;
    }
});
exports.passwordReset = passwordReset;
