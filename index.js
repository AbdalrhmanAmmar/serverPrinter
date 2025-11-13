import express from "express";
import zebraRouter from "./routers/Printer/zebra.routes.js";

const app = express();

app.use(express.json());

app.use("/print", zebraRouter);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
