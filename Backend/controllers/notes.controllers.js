const Note = require('../schema.js');

//Get all notes
const getNote = async (req, res) => {
  try {
    const notes = await Note.find(); // fetch all from DB
    res.status(200).json(notes);  
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

//Create new notes
const postNote = async (req, res) => {
  try {
    const data = req.body;

    if (!data.notes) {
      return res.status(400).json({ message: "Invalid input" });
    }

    const newNote = new Note({
      notes: data.notes,
      done: data.done || false,
      date: new Date(),
    });

    await newNote.save();

    res.status(201).json({ message: "Note created successfully", user: newNote });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update notes
const putNote = async (req, res) => {
  try {
    const note = await Note.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!note) return res.status(404).json({ message: "Notes not found" });

    res.status(200).json({ message: "Notes updated", note });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ Delete notes
const deleteNote = async (req, res) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);

    if (!note) return res.status(404).json({ message: "Notes not found" });

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { getNote, postNote, putNote, deleteNote };