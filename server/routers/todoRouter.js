
import { pool } from '../helper/db.js'
import { auth } from '../helper/auth.js'
import { Router } from 'express'
import { getTasks } from '../controllers/TaskController.js'
import { postTask } from '../controllers/TaskController.js'
import { ApiError } from '../helper/ApiError.js'


const router = Router()

router.get("/", getTasks)

router.post("/create", postTask)


// Delete a task by id
router.delete('/delete/:id', (req, res, next) => {
  const { id } = req.params
  pool.query('DELETE FROM task WHERE id = $1', [id], (err, result) => {
    if (err) return next(err)
    if (result.rowCount === 0) return ApiError("Task not found", 404)
    return res.status(200).json({ id: id })
  })
})


export default router






/*
import { Router } from 'express'
import pool from '../helper/db.js'
import { auth } from '../helper/auth.js'


const router = Router()


router.get('/', (req, res, next) => {
  pool.query('SELECT * FROM task', (err, result) => {
    if (err) {
      return next(err)
    }
    res.status(200).json(result.rows || [])
  })
})
// Create a task (tests send { description })
router.post('/create', (req, res, next) => {
  const { description } = req.body
  if (!description) {
    return res.status(400).json({ error: 'description is required' })
  }
  pool.query('INSERT INTO task (description) VALUES ($1) RETURNING *', [description], (err, result) => {
    if (err) return next(err)
    const row = result.rows[0]
    res.status(201).json({ id: row.id, description: row.description })
  })
})

// Delete a task by id
router.delete('/delete/:id', (req, res, next) => {
  const { id } = req.params
  pool.query('DELETE FROM task WHERE id = $1', [id], (err, result) => {
    if (err) return next(err)
    if (result.rowCount === 0) return res.status(404).json({ error: 'Task not found' })
    return res.status(200).json({ id: id })
  })
})

export default router







/*
// SELECT
router.get('/', (req, res, next) => {
  pool.query('SELECT * FROM task', (err, result) => {
    if (err) {
      return next(err)
    }
    return res.status(200).json(result.rows || [])
  })
})

// POST
router.post('/create', (req, res, next) => {
  const { description } = req.body
  if (!description) {
    return res.status(400).json({ error: 'description is required' })
  }
  pool.query('INSERT INTO task (description) VALUES ($1) RETURNING *', [description],
    (err, result) => {
      if (err) {
        return next(err)
      }
      res.status(201).json(result.rows[0])
    })
})


// DELETE
router.delete('/delete/:id', (req, res, next) => {
  const { id } = req.params
  console.log(`Deleting task with id: ${id}`)
  pool.query('DELETE FROM task WHERE id = $1',
    [id], (err, result) => {
      if (err) {
        return next(err)
      }
      if (result.rowCount === 0) {
        return res.status(404).json({ error: 'Task not found' })
      }
      return res.status(200).json({ id: id })
    })
})
*/

