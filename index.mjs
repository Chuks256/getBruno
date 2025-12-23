import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import mongoose from "./config/dbConfig.mjs";

dotenv.config({ quiet: true });

const server = express();

// # define middlewares ;
server.use(express.json());
server.use(cors());
server.use(bodyParser.urlencoded({ extended: true }));
server.use(bodyParser.json());
server.disable("x-powered-by");

//   # api endpoint ;
server.get("/api/v1/isServerOnline", (req, res) => {
  res.status(200).json({
    msg: "Server is online",
    bool: true,
  });
});

server.listen(process.env.PORT, () => {
  console.log("Api server is currently running");
});
