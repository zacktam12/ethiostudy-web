"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Trash2, Edit2, Save } from "lucide-react";

interface Note {
  id: string;
  content: string;
  timestamp: string;
  lessonId: string;
  createdAt: number;
}

interface NoteTakingProps {
  lessonId: string;
  currentTimestamp: number;
}

export default function NoteTaking({ lessonId, currentTimestamp }: NoteTakingProps) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [newNote, setNewNote] = useState("");
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);

  // Load notes from local storage
  useEffect(() => {
    const savedNotes = localStorage.getItem(`course-notes`);
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  // Save notes to local storage
  const saveToLocalStorage = (updatedNotes: Note[]) => {
    localStorage.setItem(`course-notes`, JSON.stringify(updatedNotes));
    setNotes(updatedNotes);
  };

  const handleAddNote = () => {
    if (!newNote.trim()) return;

    const note: Note = {
      id: Math.random().toString(36).substr(2, 9),
      content: newNote,
      timestamp: formatTime(currentTimestamp),
      lessonId: lessonId,
      createdAt: Date.now(),
    };

    const updatedNotes = [note, ...notes];
    saveToLocalStorage(updatedNotes);
    setNewNote("");
  };

  const handleDeleteNote = (id: string) => {
    const updatedNotes = notes.filter((note) => note.id !== id);
    saveToLocalStorage(updatedNotes);
  };

  const handleEditNote = (id: string, content: string) => {
    setEditingNoteId(id);
    setNewNote(content);
  };

  const handleUpdateNote = () => {
    const updatedNotes = notes.map((note) =>
      note.id === editingNoteId ? { ...note, content: newNote } : note
    );
    saveToLocalStorage(updatedNotes);
    setEditingNoteId(null);
    setNewNote("");
  };

  const formatTime = (seconds: number) => {
    const date = new Date(seconds * 1000);
    const mm = date.getUTCMinutes();
    const ss = date.getUTCSeconds().toString().padStart(2, "0");
    return `${mm}:${ss}`;
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold">Write a note at {formatTime(currentTimestamp)}</label>
        <Textarea
          placeholder="What's on your mind? Capture key takeaways..."
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          className="min-h-[100px] resize-none"
        />
        <div className="flex justify-end">
          {editingNoteId ? (
            <div className="flex gap-2">
              <Button variant="ghost" onClick={() => { setEditingNoteId(null); setNewNote(""); }}>Cancel</Button>
              <Button onClick={handleUpdateNote}>Update Note</Button>
            </div>
          ) : (
            <Button onClick={handleAddNote}>Save Note</Button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="font-semibold">Your Notes ({notes.length})</h3>
        <div className="max-h-[400px] overflow-y-auto pr-4">
            {notes.length === 0 ? (
              <p className="text-center text-sm text-muted-foreground py-8">
                No notes yet. Start writing to capture important moments!
              </p>
            ) : (
              notes.map((note) => (
                <Card key={note.id} className="group overflow-hidden">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex flex-col gap-1">
                        <span className="inline-flex w-fit items-center rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                          {note.timestamp}
                        </span>
                        <p className="text-sm leading-relaxed">{note.content}</p>
                      </div>
                      <div className="flex opacity-0 transition-opacity group-hover:opacity-100">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-primary"
                          onClick={() => handleEditNote(note.id, note.content)}
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          onClick={() => handleDeleteNote(note.id)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
      </div>
    </div>
  );
}
