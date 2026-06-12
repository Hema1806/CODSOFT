import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([
    {
      sender: "bot",
      text: "Hello! I'm your Elder Care Assistant 👋",
    },
  ]);

  const getBotResponse = (msg) => {
    msg = msg.toLowerCase();

    if (msg.includes("hi") || msg.includes("hello")) {
      return "Hello! How can I help you today?";
    } else if (msg.includes("fever")) {
      return "If you have a fever, please rest, drink fluids, and consult a doctor if symptoms persist.";
    } else if (
      msg.includes("tablet") ||
      msg.includes("medicine for fever")
    ) {
      return "I cannot prescribe medicines. Please consult a doctor.";
    } else if (msg.includes("medicine")) {
      return "Please remember to take your medicines on time 💊";
    } else if (msg.includes("emergency")) {
      return "For emergencies, call 108 immediately 🚑";
    } else if (msg.includes("health")) {
      return "Drink water, eat healthy food, and walk daily 🚶";
    } else if (msg.includes("caregiver")) {
      return "Contact your caregiver at +91 XXXXX XXXXX 📞";
    } else if (msg.includes("thank")) {
      return "You're welcome 😊";
    } else {
      return "Sorry, I don't understand that. Please ask about health, medicine, fever, or emergencies.";
    }
  };

  const sendMessage = () => {
    if (!message.trim()) return;

    const response = getBotResponse(message);

    setChat([
      ...chat,
      { sender: "user", text: message },
      { sender: "bot", text: response },
    ]);

    setMessage("");
  };

  const quickReply = (text) => {
    const response = getBotResponse(text);

    setChat([
      ...chat,
      { sender: "user", text: text },
      { sender: "bot", text: response },
    ]);
  };

 return (
  <div className="container">
    <h1 className="title">
      Elder Care Assistant Chatbot 🤖
    </h1>

    <p className="subtitle">
      Your personal healthcare companion for reminders,
      health tips and emergency assistance.
    </p>

    <div className="quick-buttons">
      <button onClick={() => quickReply("medicine")}>
        💊 Medicine
      </button>

      <button onClick={() => quickReply("emergency")}>
        🚑 Emergency
      </button>

      <button onClick={() => quickReply("health")}>
        🏥 Health Tips
      </button>

      <button onClick={() => quickReply("caregiver")}>
        📞 Caregiver
      </button>
    </div>

    <div className="chat-box">
      {chat.map((msg, index) => (
        <div
          key={index}
          className={msg.sender === "bot" ? "bot" : "user"}
        >
          {msg.text}
        </div>
      ))}
    </div>

    <div className="input-area">
      <input
        type="text"
        value={message}
        placeholder="Type your message..."
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            sendMessage();
          }
        }}
      />

      <button onClick={sendMessage}>
        Send
      </button>
    </div>

    <footer className="footer">
      Built with React | CodSoft AI Internship Project
    </footer>
  </div>
);

}
export default App;