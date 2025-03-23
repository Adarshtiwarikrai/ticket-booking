import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'
import authrouter from './routes/routes'
import movierouter from './routes/movies'

dotenv.config()
const app = express()
app.use(express.json())
app.use(express.urlencoded({ extended: true })); 
app.use(cors())
app.use(cookieParser())
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*"); // Change * to specific origin if needed
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
    res.header("Access-Control-Allow-Headers", "Content-Type");
    next();
});
app.listen(3001,()=>{
    console.log("server is running on port 3000")
})
app.use('/',authrouter)
app.use('/movies',movierouter)