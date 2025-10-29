import expresss from "express"
import { createNote, deleteNote, getAllnotes, updateNote } from "../controllers/noteController.js";
const router = expresss.Router();


router.get("/", getAllnotes)

router.post("/", createNote)  


router.put("/:id", updateNote)

router.delete("/:id", deleteNote)

export default router;