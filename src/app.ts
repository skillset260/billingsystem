import "reflect-metadata";
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
const app = express();

app.use(cors());
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("Billing System API Running");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});