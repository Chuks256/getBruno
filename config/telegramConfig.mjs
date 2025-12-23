import TelegramBot from "node-telegram-bot-api";
import dotenv from "dotenv";

dotenv.config({ quiet: true });

//  DEFINE AND CONFIG BOT
const telegramBot = new TelegramBot(process.env.TELEGRAM_API_SECRET_KEY);

export default telegramBot;