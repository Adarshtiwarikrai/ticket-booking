import nodemailer from 'nodemailer'
import dotenv from 'dotenv';

dotenv.config();
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'adarshtiwari7799@gmail.com',
        pass: 'zsqn maja ttpb rdog'
    }
});
export {transporter}