import Note from "../../models/Note.js";
import mongoose from "mongoose";

export async function getallNotes(req, res) {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.status(200).json(notes);
  } catch (error) {
    console.error("error in getting all the notes from the server", error);
    res.status(500).json({ message: "internal server error bruh" });
  }
}

export async function getNotebyID(req, res) {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "note not found" });
    res.json(note);
  } catch (error) {
    console.error("error in fetching note", error);
    res.status(500).json({ message: "internal server error bruh" });
  }
}

export async function createNote(req, res) {
  try {
    const { title, content } = req.body;
    const newNote = new Note({ title, content });
    await newNote.save();
    res.status(201).json({ message: "note created sucessfully" });
  } catch (error) {
    console.error("error in create note", error);
    res.status(500).json({ message: "internal server error bruh" });
  }
}

export async function updateNote(req, res) {
  try {
    const { title, content } = req.body;
    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      { title, content },
      { new: true }
    );
    res.status(200).json(updatedNote);
    if (!updatedNote)
      return res.status(404).json({ message: "note not found" });
  } catch (error) {
    console.error("error in updating note", error);
    res.status(500).json({ message: "internal server error bruh" });
  }
}

export async function deleteNote(req, res) {
  try {
    const deletNote = await Note.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "note deleted succesfully" });
    if (!deletNote) return res.status(404).json({ message: "note not found" });
  } catch (error) {
    console.error("error in deleting note", error);
    res.status(500).json({ message: "internal server error bruh" });
  }
}
