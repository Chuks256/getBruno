import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import connectDb from "./config/dbConfig.mjs";
import brunoTelegramBot from "./routes/brunoTelegramBotRoute/startTelegramBot.module.mjs";

dotenv.config({ quiet: true });
await connectDb();

const server = express();

//  # define telegram webhook
const webHookUrl = `/telegram/${process.env.TELEGRAM_API_SECRET_KEY}`;

// # define middlewares ;
server.use(express.json());
server.use(cors());
server.use(bodyParser.urlencoded({ extended: true }));
server.use(bodyParser.json());
server.disable("x-powered-by");

//  define route class ;
const definedBrunoTelegramBotClass = new brunoTelegramBot();

//  define routes

// ===============================================================================
// # THIS ROUTE WILL BE USED ONLY FOR SETTING WEBHOOK
// server.post(
//   `/telegram/${webHookUrl}`,
//   definedBrunoTelegramBotClass.initialiseTelegramBot
// );
// ====================================================================

server.get(
  "/api/v1/checkBrunoTelegramBotHealth",
  definedBrunoTelegramBotClass.isBrunoTelegramBotStilOnline
);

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
