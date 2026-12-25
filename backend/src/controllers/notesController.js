export function getAllNotes  (req, res) {
  res.json({
    notes: [
      "Create youuur first note",
      "Connect to theee frontend to da API",
      "Build something supper great",
    ],
  });
}

export function createNotes  (req, res) {
  res.status(201).json("You just created a new note");
}

export function updateNotes  (req, res) {
  res.status(200).json({message: "Note updated successfully!"});
}

export function deleteNotes  (req, res) {
  res.status(200).json({message:"Note deleted successfully!"});
}