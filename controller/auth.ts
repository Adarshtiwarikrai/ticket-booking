import jwt from 'jsonwebtoken'
import {client} from '../model/db'
import { transporter } from '../model/email'
import bcrypt from 'bcrypt'
import dotenv from 'dotenv'
dotenv.config()

const generatetoken=async (req:any,res:any,userid:string)=>{
    const secretkey='adarshismotherfucker' ;
    console.log(secretkey)
    const token=jwt.sign({userid},secretkey,{expiresIn:'1h'})
    res.cookie('token',token,{httpOnly:true,SameSite:true})
}
const newuser=async (req:any,res:any,next:any)=>{
    console.log("asdfas")
    const {email,full_name,password,location}=req.body;
   
    if(!email||!full_name||!password||!location){
        res.status(400).json({message:"Please provide all fields"})
        return ;
    }
    console.log('1')
    const user=await client.query(`select * from user_table where email=$1`,[email])
    if(user.rows.length>0){
        res.status(400).json({message:"User already exists"})
        return ;
    }
    console.log('2')
     const hashedpassword=await bcrypt.hash(password,10)
    const userdata= await client.query(`insert into user_table (full_name,email,location,password) 
        values ($1,$2,$3,$4)
        RETURNING *
        `, [full_name,email,location,hashedpassword])
        console.log('3')
        generatetoken(req,res,userdata.rows[0].user_id.toString());
        console.log('4')
        res.status(201).json({message:"User created successfully",name:userdata.rows[0].full_name,email:userdata.rows[0].email,password:hashedpassword})
    return ;
    
}
const login=async (req:any,res:any,next:any)=>{
    const {email,password}=req.body;
    if(!email||!password){
        res.status(400).json({message:"Please provide all fields"})
        return ;
    }
    console.log('1')
    const user=await client.query(`select * from user_table where email=$1`,[email])
    if(user.rows.length===0){
        res.status(400).json({message:"User does not exist"})
        return ;
    }
    console.log('2')
    const isvaliduser=await bcrypt.compare(password,user.rows[0].password)
    console.log(user.rows[0].password,password)
    if(!isvaliduser){
        res.status(400).json({message:"Invalid credentials"})
        return ;
    }
    console.log('3')
    generatetoken(req,res,user.rows[0].user_id.toString());
    res.status(200).json({message:"User logged in successfully",name:user.rows[0].full_name,email:user.rows[0].email})
    return ;
}
const logout= async (req:any,res:any,next:any)=>{
    res.clearCookie("token");
    res.status(200).json({message:"User logged out successfully"})
    return ;
}
const updatepassword=async (req:any,res:any,next:any)=>{
    const {email}=req.body;
    const user=await client.query(`select * from user_table where email=$1`,[email])
    if(user.rows.length===0){
        res.status(400).json({message:"User does not exist"})
        return ;
    }
    const secretkey='adarshismotherfucker' ;
    const token=jwt.sign({user_id:user.rows[0].user_id.toString()}, secretkey,{expiresIn:"15m"})
    const passwordResetLink = `https://movies-tickets/reset-password/${user.rows[0].user_id}/${token}`;
    const mailOptions = {
        from: process.env.EMAIL, // Sender's email
        to:user.rows[0].email,  // Recipient's email
        subject: 'Password Reset', // Email subject
        text:token ,// Email text content
        html: `<p>Hi ${user.rows[0].full_name},</p>

        <p>We received a password reset request for your account. Click the link below to set a new password:</p>

        <p><a href=${passwordResetLink} target="_blank">${passwordResetLink}</a></p>

        <p>If you didn't request this, you can ignore this email.</p>

        <p>Thanks,<br>
        movies ticket</p>` // html body
    };
     await transporter.sendMail(mailOptions)
     res.status(200).json({message:"Password reset link sent to your email"})
     return ;
}
const passwordReset=async(req:any,res:any)=>{
    try{
    const {id,token}=req.params;
    const {password}=req.body;
    const user=await client.query(`select * from user_table where user_id=$1`,[id])
    if(user.rows.length==0){
        res.status(404).json({message:"User not found"})
        return 
    }
    const decode=jwt.verify(token,process.env.jwt_secret as string)
    if(!decode){
        res.status(401).json({message:"Invalid token"})
        return 
    }
    const hashedpassword=await bcrypt.hash(password,10)
    const query=await client.query(`update user_table set password=$1 where user_id=$2`,[hashedpassword,id])
    res.status(200).json({message:"Password reset successfully"})
    return 
} catch(error){
    res.status(500).json({message:"Internal server error"})
    return 
}
    
}
export {login,updatepassword,newuser,logout,passwordReset}