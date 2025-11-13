import React, { useState } from "react";
import { getAIReply } from "../mockAI";

function Chat({ messages, onSend }) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), text: input, sender: "user" };
    onSend(userMsg);
    setInput("");

    setTimeout(() => {
      const aiReply = { id: Date.now(), text: getAIReply(input), sender: "ai" };
      onSend(aiReply);
    }, 800);
  };

  return (
    <div className="chat-box">
      <h2>💬 Chat</h2>
      <div className="messages">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`message ${m.sender === "user" ? "user" : "ai"}`}
          >
            {m.text}
          </div>
        ))}
      </div>
      <div className="chat-input">
        <input
          type="text"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}

export default Chat;
