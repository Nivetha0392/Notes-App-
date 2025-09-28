const express = require('express')
const mongoose = require('mongoose')
const app=express()
const cors = require('cors')
const notesRouter = require('./routes/notes.routes.js')

const PORT = process.env.PORT || 8080

const dotenv=require('dotenv')
dotenv.config()

mongoose.connect(process.env.MONGO_DB_CONNECTION_STRING)
.then(()=>{
    console.log('DB connected successfully')
})

app.use(cors())
app.use(express.json())
app.use(notesRouter)

app.listen(PORT,()=>{
    console.log(`Server is running on port http://localhost:${PORT}`)
})
