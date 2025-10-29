export function getAllnotes (req, res){
res.status(200).send("you just fetched the notes");

}

export function createNote (req,res) {
    res.status(201).json({message:"note created succrssfully"});

}

export function updateNote(req,res) {
    res.status(200).json({message:"note updated succsufully"})
}
export function deleteNote(req, res) {
    res.status(200).json({message: "note deleted seccesfully"})
}