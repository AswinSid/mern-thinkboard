import express from "express";
import {
  createNote,
  deleteNote,
  getallNotes,
  getNotebyID,
  updateNote,
} from "../controller/controller.js";

const route = express.Router();

route.get("/", getallNotes);

route.get("/:id", getNotebyID);

route.post("/", createNote);

route.put("/:id", updateNote);

route.delete("/:id", deleteNote);

export default route;
