import express, { Request, Response } from "express";
import axios from "axios";

const app = express();
const PORT = 3000;
const OLLAMA_API_URL = "";

app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => {
  return res.send("test")
})

app.listen(PORT, () => {
  console.log("server berjaln pada port ", PORT);
});
