import { Router } from "express";
import z from "zod"
import bcrypt from "bcrypt"
const userrouter  = Router();

userrouter.post("/signup", (req, res) => {
    const requirebody =z.object({
        email:z.string().min(2).max(33),
        password:z.string().min(2).max(33),
        name:z.string().min(2).max(33)

    })
    const {email,password,name} = req.body;
    const body = requirebody.safeParse(req.body);
    
    const hashedpass= bcrypt.hash(password, 10);

    if(hashedpass){
        
        const user = usermodel.create({
            email:email,
            password:hashedpass,
            name:name
        })

        res.json({
            message:"user created"
        })
    }
})



module.exports = userrouter;