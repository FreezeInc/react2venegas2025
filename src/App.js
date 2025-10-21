import React, { useState } from "react";
import "./style.css";
import { PostIt } from "./components/PostIt";
import { PostItForm } from "./components/PostItForm";

export function App() {
  const [notes, setNotes] = useState([]);

  const addNote = (title, description) => {
    const newNote = { id: Date.now(), title, description };
    setNotes([...notes, newNote]);
  };

  const eliminarNota = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };


  return (
    <div className="container">
      <h1>Post It Simulator!</h1>
      <PostItForm addNote={addNote} />
        <ul>
          {notes.map((note) => (
          <PostIt
            key={note.id}
            id={note.id}
            title={note.title}
            description={note.description}
            eliminarNota={eliminarNota}
          />
        ))}
        </ul>
    </div>
  );
}