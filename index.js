import express from "express";
import db from "db.js";
import userRoutes from "./routes/UserRoutes.js";
app.use("/api/users", userRoutes);



const app = express();
app.use(express.json());

app.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT 1 + 1 AS result");
    res.send(`Connexion MySQL réussie! Test: ${rows[0].result}`);
  } catch (err) {
    res.status(500).send("Erreur de connexion à la base de données: " + err.message);
  }
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));