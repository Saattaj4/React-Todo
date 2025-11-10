import { selectAllTasks } from '../models/Task.js'
import { insertTask } from '../models/Task.js'
import { ApiError } from '../helper/ApiError.js'

// Middleware

const getTasks = async (req, res, next) => {
    try {
        const result = await selectAllTasks()
        return res.status(200).json(result.rows || [])
    } catch (error) {
        return next(error)
    }
}


const postTask = async (req, res, next) => {
    const description = req.body?.description ?? req.body?.task?.description
    try {
        if (!description || description.trim().length === 0) {
            return next(new ApiError('Task description is required', 400))
        }

        const result = await insertTask(description)
        return res.status(201).json({ id: result.rows[0].id, description: result.rows[0].description })
    } catch (error) {
        return next(error)
    }
}
export { getTasks, postTask }
