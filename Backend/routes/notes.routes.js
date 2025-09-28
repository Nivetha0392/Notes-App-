const express = require('express')
const router=express.Router()// Router package in express
const {getNote,putNote,postNote,deleteNote}= require('../controllers/notes.controllers.js')

router.get('/note',getNote)

router.post('/addnote',postNote)

router.put('/updatenote/:id',putNote)

router.delete('/deletenote/:id',deleteNote)

module.exports=router