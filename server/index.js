import express from 'express'
import cors from 'cors'
import todoRouter from './routers/todoRouter.js'
import userRouter from './routers/userRouter.js'

const app = express()

app.use(cors())
app.use(express.json())

// mount routers
app.use('/', todoRouter)
app.use('/user', userRouter)

const PORT = process.env.PORT || 3001

// start server when this file is executed directly
const server = app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`)
})

export default app
