import express, { type Request, Response, NextFunction } from "express";
import http from "http";
import dotenv from "dotenv";
const app = express();
app.use(express.json());

app.use("/", async (req, res) => {
  console.log("request", req.url, req.method);
});

const port = 3000;
app.listen(port, () => {
  console.log(`serving on port ${port}`);
});
