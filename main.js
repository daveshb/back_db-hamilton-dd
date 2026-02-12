import express from "express";
import { dbConnection } from "./lib/database.js";
import User from "./models/users.js";
import Doctors from "./models/doctors.js";

const app = express();

app.get("/user", async (req, res)  => {
// conexion con db
await dbConnection()
const result = await User.find()

  res.json(
    {
      message: "usarios desde db",
      data: result,
    }
);
});

app.get("/doctors", async (req, res)  => {
// conexion con db
dbConnection()
const result = await Doctors.find()

  res.json(
    {
      message: "doctores desde db",
      data: result,
    }
);
});








app.post("/user", (req, res) => {
  res.json([
    {
      message: "Este es un post",
    },
  ]);
});

app.put("/user", (req, res) => {
  res.json([
    {
      message: "Este es un Put",
    },
  ]);
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
