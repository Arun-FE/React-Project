import React, { useState } from "react";
import Header from "./components/Header";
import Chat from "./components/Chat";
import Notes from "./components/Notes";

function App() {
  const [messages, setMessages] = useState(
    JSON.parse(localStorage.getItem("messages")) || []
  );
  const [notes, setNotes] = useState(
    JSON.parse(localStorage.getItem("notes")) || []
  );

  const addMessage = (msg) => {
    const updated = [...messages, msg];
    setMessages(updated);
    localStorage.setItem("messages", JSON.stringify(updated));
  };

  const addNote = (note) => {
    const updated = [...notes, note];
    setNotes(updated);
    localStorage.setItem("notes", JSON.stringify(updated));
  };

  const deleteNote = (id) => {
    const updated = notes.filter((note) => note.id !== id);
    setNotes(updated);
    localStorage.setItem("notes", JSON.stringify(updated));
  };

  return (
    <div className="app">
      <Header />
      <div className="main-container">
        <Chat messages={messages} onSend={addMessage} />
        <Notes notes={notes} addNote={addNote} deleteNote={deleteNote} />
      </div>
    </div>
  );
}

export default App;
