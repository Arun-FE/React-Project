import React, { useState } from "react";

function Notes({ notes, addNote, deleteNote }) {
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (!text.trim()) return;
    addNote({ id: Date.now(), text });
    setText("");
  };

  return (
    <div className="notes-box">
      <h2>📝 Notes</h2>
      <textarea
        placeholder="Write a note..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleAdd}>Add Note</button>
      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            {note.text}
            <button onClick={() => deleteNote(note.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Notes;
