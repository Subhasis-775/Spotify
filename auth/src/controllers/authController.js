import userModel from '../models/userModel.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { publishtToQueue } from '../broker/rabbit.js';

export const register=async(req, res)=> {

    const { email, password, fullname: { firstName, lastName }, role = "user" } = req.body;

    const isUserAlreadyExists = await userModel.findOne({ email })

    if (isUserAlreadyExists) {
        return res.status(400).json({ message: "User already exists" });
    }

    const hash = await bcrypt.hash(password, 10);


    const user = await userModel.create({
        email,
        password: hash,
        fullname: {
            firstName,
            lastName
        },
        role
    })

    const token = jwt.sign({
        id: user._id,
        role: user.role,
        fullname: user.fullname
    }, process.env.JWT_SECRET, { expiresIn: "2d" })

    await publishtToQueue("user_created",{
        id:user._id,
        email:user.email,
        fullname:user.fullname,
        role:user.role
    })
    res.cookie("token", token)

    res.status(201).json({
        message: "User created successfully",
        user: {
            id: user._id,
            email: user.email,
            fullname: user.fullname,
            role: user.role
        }
    })

}

export const googleAuthCallback=async(req, res)=> {
    try{
    const user = req.user;
    console.log(user);

    const isUserAlreadyExists = await userModel.findOne({
        $or: [
            { email: user.emails[ 0 ].value },
            { googleId: user.id }
        ]
    })



    if (isUserAlreadyExists) {
        const token = jwt.sign({
            id: isUserAlreadyExists._id, 
            role: isUserAlreadyExists.role,
            fullname: isUserAlreadyExists.fullname
        }, process.env.JWT_SECRET, { expiresIn: "2d" });
        res.cookie("token",token);
    return res.status(200).json({
        message:"Login successful",
        user:{
            id:isUserAlreadyExists._id,
            email:isUserAlreadyExists.email,
            fullname:isUserAlreadyExists.fullname,
            role:isUserAlreadyExists.role,
        }
    })

    }
    

    const newUser = await userModel.create({
        googleId: user.id,
        email: user.emails[ 0 ].value,
        fullname: {
            firstName: user.name.givenName,
            lastName: user.name.familyName
        },
        role:'user'
    })
    await publishtToQueue("user_created",{
        id:newUser._id,
        email:newUser.email,
        fullname:newUser.fullname,
        role:newUser.role
    })

    const token = jwt.sign({
        id: newUser._id,
        role: newUser.role,
        fullname: newUser.fullname
    }, process.env.JWT_SECRET, { expiresIn: "2d" })

    res.cookie("token", token);
    res.status(201).json({
        message:"User created successfully",
        user:{
            id:newUser._id,
            email:newUser.email,
            fullname:newUser.fullname,
            role:newUser.role
        }
    })
}
catch(error){
    console.error(error);
    return res.status(500).json({message:"Internal server error"});
}
}

export const login=async(req, res)=> {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email })

    if (!user) {
        return res.status(400).json({ message: "Invalid email or password" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({
        id: user._id,
        role: user.role,
        fullname: user.fullname
    }, config.JWT_SECRET, { expiresIn: "2d" })

    res.cookie("token", token)

    res.status(200).json({
        message: "User logged in successfully",
        user: {
            id: user._id,
            email: user.email,
            fullname: user.fullname,
            role: user.role
        }
    })
}