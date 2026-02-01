import express from 'express'
import { registerController, logInController, createTodoController, getTodoController, deleteTodoController, updateTodoController } from '../controller/controller.js'
import { verifyToken } from '../middlewares/tokenVerify.js'
import userModel from '../model/model.js'

const router = express.Router()

router.post("/register", registerController)

router.post("/login", logInController)


router.post("/create-todo/:username",verifyToken, createTodoController)
router.get("/todo-list/:username", verifyToken,getTodoController )
router.delete("/todo-delete/:id",verifyToken,deleteTodoController)
router.put("/updateTodo/:id",verifyToken,updateTodoController)

export default router 
