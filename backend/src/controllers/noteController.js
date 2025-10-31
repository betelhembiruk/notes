import Note from "../models/Note.js"




export async function getAllnotes (req, res){
try{
    const notes = await Note.findx()
    res.status(200).json(notes);
}
catch(error){
console.error("Error in getAllNOtes controller", error);

res.status(500).json({message:"Internal server error"});

}
}

export async function createNote (req,res) {
try{
    const {title, content} = req.body
const newNote = new Note({
    title,
    content,    
})
await newNote.save();

res.status(201).json({message:"note created successfully"});
}
catch(error){

    console.error("Error increateNote controller", error);

res.status(500).json({message:"Internal server error"});
}
}

export function updateNote(req,res) {
    res.status(200).json({message:"note updated succsufully"})
}
export function deleteNote(req, res) {
    res.status(200).json({message: "note deleted seccesfully"})
}