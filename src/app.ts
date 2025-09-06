import dotenv from "dotenv";
                                
dotenv.config()

import express from "express"
import authRoutes from './routes/authRoutes'
import usersRoutes from './routes/userRoutes'

const app = express()

app.use(express.json())

// ? RUTAS

app.use('/auth', authRoutes)
app.use('/users', usersRoutes)

// ? Hacer una api rest


export default app
