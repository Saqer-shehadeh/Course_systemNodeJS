import { AppError } from "../../utils/AppError.js";
import * as authQuery from './auth.data.js'
import * as bcrypt from '../../utils/crypt.js'
import jwt from "jsonwebtoken"
import User from "../../../database/models/user.model.js"
import { generateToken } from "../../utils/jwt/generetetoken.js";
import generateCode from "../../utils/generateDoce.js";
import { sendEmail } from "../../utils/mail/nodemailer.js";
export const register = async ({ name, email, password ,role="student"}) => {
    const existingUser = await authQuery.findUserByEmail(email);
    if (existingUser) {
        throw new AppError("email exist", 409)
    }
    if (!name || !email || !password) {
        throw new AppError("missing required fields", 400)
    }
    const hashedPassword = await bcrypt.hash(password)
    const code = generateCode(4)
    await sendEmail({
        to:email,
        subject:"confirme",
        html:`your code ${code}`
    })
    const newUser = await authQuery.createUser({ name, email, password: hashedPassword, code, isConfirmed: false,role})
    return {
        name: newUser.name,
        email: newUser.email,


    }
}
export const login = async ({ email, password }) => {
    const user = await authQuery.findUserByEmail(email)
    if(!user.isConfirmed){
        throw new AppError("must confirm email", 401)

    }
    if (!user) {
        throw new AppError("invalid credentials", 401)
    }
    const isMatch = await bcrypt.compareHash(password, user.password)
    if (!isMatch) {
        throw new AppError("wrong credentials", 404)
    }
    const token = generateToken({
        id: user.id,
        name: user.name,
        email: user.email,
    });
    return token

}

export const confirmeEmail=async({email,code})=>{
        if (!email || !code) {
        throw new AppError("email and code are required", 400);
    }

    const user=await authQuery.findUserByEmail(email)
    if(!user){
        throw new AppError("user not found",404)
    }
    if(user.isConfirmed){
           throw new AppError("already confirmed",404)
    }
    if(user.code!==code){
        throw new AppError("invalid code ",400)
    }
    await authQuery.confirmeEmail(email)
    return true
}


