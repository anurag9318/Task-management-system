import userModel, { todoModel } from "../model/model.js"
import bcrypt from 'bcrypt'

import jwt from 'jsonwebtoken'

export const registerController = async (req, res) => {
    try {
        const { name, email, password } = req.body
        const isExist = await userModel.findOne({ email }) 
        if (isExist) {
            return res.status(200).json({
                success: false,
                code: 409   ,
                message: "User Already Exist",
                data: [isExist.name, isExist.email],
                error: true
            })
        } else {
            // bcrypt password encryption => start
            //const salt = bcrypt.genSaltSync(saltRounds);

            const hashpassword = bcrypt.hashSync(password, 10); // 10 is the value of salt  , we define saltRounds in numbers 10 or 12 or 14+ 
            // encryption => end

            const data = new userModel({ name, email, password: hashpassword })
            const result = await data.save()
            return res.status(201).json({
                success: true,
                code: 201,
                message: "User Registered Successfully",
                userID: result._id,
                data: [result.name, result.email],
                error: false
            })
        }
    } catch (error) {
        return res.status(501).json({
            success: false,
            code: 500,
            message: "Internal Server Error",
            data: [],
            error: true
        })
    }
}

export const logInController = async (req, res) => {
    try {
        const { email, password } = req.body
        const data = await userModel.findOne({ email })
        if (!data) {
            return res.json({
                success: false,
                code: 400,
                message: "user not exist.",
                error: true
            })
        }
        // matching the password with the hash password
        const isPassMatch = await bcrypt.compare(password, data.password)

        if (!isPassMatch) {
            return res.status(200).json({
                success: false,
                code: 401,
                message: "Invalid credentials...",
                error: true,

            })
        } else {

            data.password = undefined
            const payload = { email: data.email }
            const token = jwt.sign(payload, 'JWT_SECRET_KEY', { expiresIn: "1h" });
            console.log(token)

            return res.status(200).json({
                success: true,
                code: 200,
                message: "Login successfully.",
                // userID: [data._id, data.name],
                token: token,
                user: data
            })
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            massage: "Internal server Problem",
            code: 500,
            error: true
        })
    }
}

export const createTodoController = async (req, res) => {
    try {
        const { name, status, priority, description } = req.body
        const {username} = req.params
        const isExist = await todoModel.findOne({ name })
        if(isExist){
            return res.json({
                success: false,
                code: 400,
                message: "name already exists",
                error: true
            })
        } else {
            const data = new todoModel({ name, status,priority, description, username:username })
            const result = await data.save()
            if (result) {
                return res.status(200).json({
                    success: true,
                    code: 200,
                    message: "created successfully",
                    error: false
                })
            } else {
                return res.json({
                    success: false,
                    code: 404,
                    message: "created failed",
                    error: true
                })
            }
        }

    } catch (error) {
        return res.status(500).json({
            success: false,
            code: 500,
            message: "Internal Server Error",
            error: true
        })
    }
}

export const getTodoController = async (req, res) => {

    try {
        const {username}= req.params
        console.log(username)
        const tododata = await todoModel.find({username})
        return res.json({
            success: true,
            code: 200,
            message: "Todo Get",
            todo: tododata,
            error: false
        })
    } catch (error) {
        return res.status(500).json({
            message: "internal server error"
        })
    }
}

export const deleteTodoController = async (req, res) => {

    try {
        const { id } = req.params
        const isExist = await todoModel.findOne({ _id: id })
        if (!isExist) {
            return res.json({
                success: false,
                code: 404,
                message: "Todo not found",
                error: true
            })
        } else {
            const data = await todoModel.deleteOne({ _id: id })
            return res.json({
                success: true,
                code: 200,
                message: "todo deleted successfully",
                error: false
            })
        }

    } catch (error) {
        return res.json({
            success: false,
            code: 500,
            message: "Internal Server Error",
            error: true
        })
    }
}

export const updateTodoController = async (req, res) => {
    try {
        const { id } = req.params
        const isExist = await todoModel.findById(id)
        if (!isExist) {
            return res.json({
                success: false,
                code: 201,
                message: "Todo not found",
                error: true
            })
        }
        const { name, status,priority, description } = req.body
        const data = await todoModel.updateOne({ _id: id }, { $set: { name, status , priority, description} })
        return res.json({
            success: true,
            code: 200,
            message: "todo updated successfully",
            error: false
        })


    } catch (error) {
        return res.json({
            success: false,
            code: 500,
            message: "Internal Server Error",
            error: true
        })
    }
}