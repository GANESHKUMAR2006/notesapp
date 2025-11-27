"use client";

import { useState, useEffect } from "react";
import CreateNote from "./createnote";

export default function Notes() {
  const [inputText, setInputText] = useState("");
  const [notes, setNotes] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  // Load saved notes
  useEffect(() => {
    const saved = localStorage.getItem("myNotes");
    if (saved) setNotes(JSON.parse(saved));
  }, []);

  // Save notes on change
  useEffect(() => {
    localStorage.setItem("myNotes", JSON.stringify(notes));
  }, [notes]);

  // CREATE
  const saveHandler = () => {
    if (!inputText.trim()) return;

    const newNote = {
      id: Date.now(),
      text: inputText,
      color: randomColor(),
    };

    setNotes([...notes, newNote]);
    setInputText("");
  };

  // DELETE
  const deleteNote = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  // ENABLE EDIT
  const startEdit = (id, text) => {
    setEditingId(id);
    setEditingText(text);
  };

  // SAVE EDIT
  const saveEdit = (id) => {
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, text: editingText } : note
      )
    );
    setEditingId(null);
    setEditingText("");
  };

  return (
    <div className="p-4">
      <CreateNote
        inputText={inputText}
        setInputText={setInputText}
        saveHandler={saveHandler}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6">
        {notes.map((note) => (
          <div
            key={note.id}
            style={{ backgroundColor: note.color }}
            className="p-3 rounded-md shadow-md rotate-[-2deg] hover:rotate-0 transition relative"
          >
            {/* If editing */}
            {editingId === note.id ? (
              <div>
                <textarea
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  className="w-full p-2 border rounded"
                />
                <button
                  onClick={() => saveEdit(note.id)}
                  className="mt-2 px-3 py-1 bg-green-500 text-white rounded"
                >
                  Save Edit
                </button>
              </div>
            ) : (
              <>
                {/* Regular Note */}
                <p>{note.text}</p>

                <div className="flex gap-2 absolute top-2 right-2">
                  {/* Edit Button */}
                  <button
                    onClick={() => startEdit(note.id, note.text)}
                    className="px-2 py-1 bg-blue-500 text-white rounded"
                  >
                    Edit
                  </button>

                  {/* Delete Button */}
                  <button
                    onClick={() => deleteNote(note.id)}
                    className="px-2 py-1 bg-red-500 text-white rounded"
                  >
                    X
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function randomColor() {
  const colors = ["#FFF9A6", "#FFD7C3", "#C5F1FF", "#DCC4FF", "#C8FFDA"];
  return colors[Math.floor(Math.random() * colors.length)];
}
