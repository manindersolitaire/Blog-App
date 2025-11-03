
const userModel = require('../models/userModel')
const bcrypt = require('bcrypt')
exports.registerController = async(req,res)=>{
    try{
         const {username, email , password} = req.body;

         if(!username || !email || !password){
             return res.status(400).send({
                 message: 'Please provide all required fields.',
                 success: false
             });
         }
        // Exisiting User
        const exisitingUser = await userModel.findOne({email})
        if(exisitingUser){
            return res.status(400).send({
                message: 'Email already in use.',
                success: false
            });
        }

        // hash password
        const string =  password.toString();
        const hashedPassword =  await bcrypt.hash(string,10)
        // New User
        const user = new userModel({username,email,password:hashedPassword})
        await user.save()
        return res.status(201).send({
            message: 'User registered successfully.',
            success: true,
            user
        })
    }
    catch(error){
        console.error(error);
        return res.status(500).send({
            message: 'An error occurred while registering a new user.',
            sucess: false,
            error
        });
    }
}

// GET ALL USERS

exports.getAllUsers = async (req,res)=>{
    try{
        const users = await userModel.find({})
        return res.status(200).send({
            userCount : users.length,
            message: 'All users fetched successfully.',
            success: true,
            users
        })
    }
    catch(error){
        console.error(error);
        return res.status(500).send({
            message: 'An error occurred while getting all users.',
            success: false,
            error
        });
    }
}

exports.loginController = async (req,res)=>{
    try{
        const {email, password} = req.body;
        // Validation
        if(!email||!password){
            return res.status(400).send({
                message: 'Please provide all required fields.',
                success: false
            });
        }
        // Password
        const user = await userModel.findOne({email})
        if(!user){
            return res.status(401).send({
                message: 'Invalid credentials.',
                success: false
            });
        }
        const isMatch= await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(401).send({
                message: 'Invalid credentials.',
                success: false
            });
        }
        return res.status(200).send({
            success: true,
            message: 'Logged in successfully.',
            user
        })
    }
    catch(error){
        console.error(error);
        return res.status(500).send({
            message: 'An error occurred while logging in.',
            success: false,
            error
        });
    }
}