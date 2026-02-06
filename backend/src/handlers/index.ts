import { Request, Response } from "express"
import { validationResult } from "express-validator"
import slug from 'slug'
import User from "../models/User"
import { comparePassword, hashPassword } from "../utils/auth"
import { generateJWT } from "../utils/jwt"

export const createAccount = async(req:Request,res:Response) => {
    
    const { email, password,} = req.body

    const userExist = await User.findOne({ email })
    if(userExist){
        const error = new Error('This email its already registered')
        return res.status(409).json({error : error.message})

    }

    const handle = slug(req.body.handle, '')

    const handleExist = await User.findOne({ handle })
    if(handleExist){
        const error = new Error('This Username its not available')
        return res.status(409).json({error : error.message})
    }

    const user = new User(req.body)
    user.password = await hashPassword(password)
    user.handle = handle
    
    await user.save()
    res.status(201).send('User created successfully')

}

export const login = async(req:Request,res:Response) => {
 
    const { handle, password,} = req.body

    let errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({errors : errors.array()})
    }

    const handleLogin = await User.findOne({ handle })
    if(!handleLogin){
        const error = new Error('Username was not found')
        return res.status(404).json({error : error.message})

    }
    
    const isPasswordCorrect = await comparePassword(password, handleLogin.password)

    if(!isPasswordCorrect){
        const error = new Error('Wrong password')
        return res.status(401).json({error : error.message})

    }

    const token = generateJWT({id: handleLogin._id})
    console.log(token)

    return res.status(200).json(token)
}
