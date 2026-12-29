
import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Личный тренер AI работает!");
});

app.post("/chat", (req, res) => {
  const { message, mood, load } = req.body;

  if (!message || !message.trim()) {
    return res.status(400).json({
      error: "Напиши сообщение тренеру"
    });
  }

  res.json({
    reply: "Я получил твоё сообщение: " + message +
      ". Скоро подключим настоящий искусственный интеллект!",
    mood: mood || "motivate",
    load: load || "normal"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Личный тренер AI запущен на порту " + PORT);
});
