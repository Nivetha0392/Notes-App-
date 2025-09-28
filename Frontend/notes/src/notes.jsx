import React, { useState, useEffect } from "react";
import { FaCheck, FaTrash, FaPen, FaUndo } from "react-icons/fa";
import "./App.css";
import axios from "axios";

const NotesApp = () => {
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchNotes();
  }, []);

  //fetvh all notes from DB
  const fetchNotes = async () => {
    try {
      const res = await axios.get('http://localhost:8080/note');
      setNotes(res.data);
    } catch (err) {
      console.error("Error fetching notes:", err);
    }
  };

  // Add and update
const addNote = async () => {
  if (input.trim() === "") return;

  try {
    if (editingId) {
      const updatedData = {
        notes: input,
        date: new Date().toLocaleString(), // ✅ new date each update
      };

      const res = await axios.put(
        `http://localhost:8080/updatenote/${editingId}`,
        updatedData
      );

      setNotes(
        notes.map((n) => (n._id === editingId ? res.data.note : n))
      );
      setEditingId(null);
    } else {
      const newNote = {
        notes: input,
        date: new Date().toLocaleString(), // ✅ store date when adding
      };

      const res = await axios.post("http://localhost:8080/addnote", newNote);
      setNotes([...notes, res.data.user]);
    }
    setInput("");
  } catch (err) {
    console.error("Error adding/updating note:", err);
  }
};

const editNote = (note) => { setInput(note.notes); setEditingId(note._id); };

  //Delete Note
  const deleteNote = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/deletenote/${id}`);
      setNotes(notes.filter((n) => n._id !== id));
    } catch (err) {
      console.error("Error deleting note:", err);
    }
  };


  //Toggle done
  const toggleDone = async (note) => {
    try {
      const res = await axios.put(`http://localhost:8080/updatenote/${note._id}`, {done: !note.done});
      setNotes(notes.map((n) => (n._id === note._id ? res.data.note : n)));
    } catch (err) {
      console.error("Error toggling done:", err);
    }
  };

  return (
    <div className="app-container">
      <h1 className="title">📒 Notes App</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Write a note..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={addNote}>{editingId ? "Update" : "Add"}</button>
      </div>

      <ul className="notes-list">
        {notes.map((note) => (
          <li key={note._id} className="note-item">
            <div className="note-content">
              <span className={note.done ? "done" : ""}>{note.notes}</span>
              <small className="note-date">
                {new Date(note.updatedAt).toLocaleString()}
              </small>
            </div>
            <div className="actions">
              <button
                onClick={() => toggleDone(note)}
                title={note.done ? "Undo" : "Done"}
              >
                {note.done ? <FaUndo /> : <FaCheck />}
              </button>
              <button onClick={() => editNote(note)} title="Edit">
                <FaPen />
              </button>
              <button onClick={() => deleteNote(note._id)} title="Delete">
                <FaTrash />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NotesApp;
