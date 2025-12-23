import telegramBot from "../../config/telegramConfig.mjs";
import dotenv from "dotenv";

dotenv.config({
  quiet: true,
});

class brunoTelegramBot {
  async initialiseTelegramBot(req, res) {
    try {
      telegramBot.processUpdate(req.body);
      res.sendStatus(200);
    } catch (err) {
      console.log("Something went wrong starting telegram bot");
      res
        .status(503)
        .json({ msg: "Something went wrong starting telegram bot" });
    }
  }
  async isBrunoTelegramBotStilOnline(req, res) {
    try {
      res.status(200).json({ msg: "Bruno Telegram ot is active" });
    } catch (err) {
      console.log("Something went wrong starting telegram bot");
      res
        .status(503)
        .json({ msg: "Something went wrong starting telegram bot" });
    }
  }
}

export default brunoTelegramBot;
