import express from "express"
import path from "node:path"
import { fileURLToPath } from "node:url"
import notesRoutes from "./notes/notesRoutes.js"
import {connectDB} from "./config/db.js"; // Import the connectDB function

const app = express();
const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const frontendPath = path.join(projectRoot, "frontend");

await connectDB();

app.use("/api/notes", notesRoutes);

app.use(express.static(frontendPath));

app.listen(5001, "0.0.0.0", () => {
  console.log("Server started on http://localhost:5001");
});

//mongodb+srv://elricygonia05_db_user:G1VfaQQyca3uiMEq@cluster0.xdxomge.mongodb.net/