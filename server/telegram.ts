import axios from "axios";

export async function sendTelegramMessage(message: string) {
  try {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    const url = `https://api.telegram.org/bot${token}/sendMessage`;

    await axios.post(url, {
      chat_id: chatId,
      text: message,
    });

    console.log("Telegram alert sent successfully!");
  } catch (error) {
    console.error("Telegram Error:", error);
  }
}