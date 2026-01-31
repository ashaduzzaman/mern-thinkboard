import Note from "../models/Note.js";

const getAllNotes = async (_, res) => {
  try {
    const notes = await Note.find({}).sort({ createdAt: -1 }); // Sort by newest first
    res.status(200).json(notes);
  } catch (error) {
    console.error("Error fetching notes from getAllNotes controller", error);
    res.status(500).json({ message: "Something went wrong. Try again later." });
  }
};

const getSingleNotes = async (req, res) => {
  try {
    const { id } = req.params;
    const note = await Note.findById(id);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json(note);
  } catch (error) {
    console.error("Error fetching note from getSingleNotes controller", error);
    res.status(500).json({ message: "Something went wrong. Try again later." });
  }
};

const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const note = new Note({ title, content });
    const newNote = await note.save();
    res
      .status(201)
      .json({ message: "Note created successfully", note: newNote });
  } catch (error) {
    console.error("Error fetching notes from createNote controller", error);
    res.status(500).json({ message: "Something went wrong. Try again later." });
  }
};

const updateNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    const updateNote = await Note.findByIdAndUpdate(
      id,
      { title, content },
      { new: true },
    );
    if (!updateNote) {
      return res.status(404).json({ message: "Note not found" });
    }
    res
      .status(200)
      .json({ message: "Note updated successfully", note: updateNote });
  } catch (error) {
    console.error("Error updating note in updateNote controller", error);
    res.status(500).json({ message: "Something went wrong. Try again later." });
  }
};

const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;
    const deleteNote = await Note.findByIdAndDelete(id);
    if (!deleteNote) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json({ message: "Note deleted successfully" });
  } catch (error) {
    console.error("Error deleting note in deleteNote controller", error);
    res.status(500).json({ message: "Something went wrong. Try again later." });
  }
};

export { getAllNotes, getSingleNotes, createNote, updateNote, deleteNote };
