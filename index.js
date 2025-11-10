import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import todoRouter from './server/routers/todoRouter.js'
import userRouter from './server/routers/userRouter.js'

dotenv.config()

const enviroment = process.env.NODE_ENV

const port = process.env.PORT || 3001

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended: false}))

app.use('/', todoRouter)
app.use('/user', userRouter)


// Port listener
app.listen(port)

app.use((err,req,res,next) => {
 const statusCode = err.status || 500
 res.status(statusCode).json({
 error: {
 message: err.message,
 status: statusCode
 }
 })
})