const express = require('express')
const cors = require('cors')
const morgan = require('morgan')
const colors = require('colors')
const dotenv = require('dotenv')
const connectDB = require('./config/db')

dotenv.config()

const app = express()
const userRoutes = require('./routes/userRoutes')
const blogRoutes = require('./routes/blogRoutes')

app.use(cors())
app.use(morgan('dev'))
app.use(express.json())
connectDB()
// Routes 

app.use('/api/v1/user',userRoutes)
app.use('/api/v1/blog',blogRoutes)

const PORT = process.env.PORT || 8080

app.listen(PORT,()=>{
    console.log(`Server running on ${process.env.DEV_MODE} mode port on ${PORT}`.yellow.bold)
})