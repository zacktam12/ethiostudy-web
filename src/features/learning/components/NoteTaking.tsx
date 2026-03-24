"use client";

import React, { useState } from "react";
import { useNotes } from "@/features/learning/hooks/notes/useNotes";
import { useCreateNote } from "@/features/learning/hooks/notes/useCreateNote";
import { useUpdateNote } from "@/features/learning/hooks/notes/useUpdateNote";
import { useDeleteNote } from "@/features/learning/hooks/notes/useDeleteNote";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Trash2, 
  Edit2, 
  Save,
  BookOpen,
  Clock,
  Plus,
  X,
  Check,
  FileText,
  Loader2
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NoteTakingProps {
  lessonId: string;
  currentTimestamp: number;
}

export default function NoteTaking({ lessonId, currentTimestamp }: NoteTakingProps) {
  const { data: notesData, isLoading } = useNotes(lessonId);
  const notes = notesData?.data || [];

  const { mutate: createNote, isPending: isCreating } = useCreateNote();
  const { mutate: updateNote, isPending: isUpdating } = useUpdateNote(lessonId);
  const { mutate: deleteNote, isPending: isDeleting } = useDeleteNote(lessonId);

  const [newNote, setNewNote] = useState("");
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [isWriting, setIsWriting] = useState(false);

  const handleAddNote = () => {
    if (!newNote.trim()) return;

    createNote(
      { lessonId, payload: { content: newNote, timestamp: Math.floor(currentTimestamp) } },
      {
        onSuccess: () => {
          setNewNote("");
          setIsWriting(false);
        }
      }
    );
  };

  const handleDeleteNote = (id: string) => {
    deleteNote(id);
  };

  const handleEditNote = (id: string, content: string) => {
    setEditingNoteId(id);
    setNewNote(content);
    setIsWriting(true);
  };

  const handleUpdateNote = () => {
    if (!editingNoteId || !newNote.trim()) return;

    updateNote(
      { noteId: editingNoteId, payload: { content: newNote } },
      {
        onSuccess: () => {
          setEditingNoteId(null);
          setNewNote("");
          setIsWriting(false);
        }
      }
    );
  };

  const handleCancel = () => {
    setEditingNoteId(null);
    setNewNote("");
    setIsWriting(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const formatDate = (timestamp: string | number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="flex flex-col h-full bg-card rounded-xl border">
      {/* Header */}
      <div className="border-b p-4 bg-muted/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-primary" />
            <h3 className="font-semibold text-foreground">My Notes</h3>
          </div>
          <div className="flex items-center gap-2">
            {isLoading ? (
              <Loader2 className="h-4 w-4 text-muted-foreground animate-spin" />
            ) : (
              <span className="text-xs font-medium text-muted-foreground bg-card px-2 py-1 rounded-full border">
                {notes.length} {notes.length === 1 ? "note" : "notes"}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Note Input Area */}
      <div className="p-4 border-b bg-gradient-to-b from-muted/30 to-card">
        {!isWriting ? (
          <button
            onClick={() => setIsWriting(true)}
            className="w-full flex items-center gap-3 p-3 rounded-lg border border-dashed border-border hover:border-primary hover:bg-primary/5 transition-colors group"
          >
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20">
              <Plus className="h-4 w-4 text-primary" />
            </div>
            <span className="text-sm text-muted-foreground group-hover:text-primary">
              Add note at {formatTime(currentTimestamp)}
            </span>
          </button>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                {editingNoteId ? "Editing note" : `Note at ${formatTime(currentTimestamp)}`}
              </span>
              <button
                onClick={handleCancel}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            
            <Textarea
              placeholder="Write your thoughts, key takeaways, or questions..."
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              className="min-h-[100px] resize-none border-border focus:border-primary focus:ring-1 focus:ring-primary"
              autoFocus
            />
            
            <div className="flex justify-end gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleCancel}
                className="h-9"
              >
                Cancel
              </Button>
              <Button 
                size="sm" 
                onClick={editingNoteId ? handleUpdateNote : handleAddNote}
                disabled={!newNote.trim() || isCreating || isUpdating}
                className="h-9 bg-primary hover:bg-primary/90"
              >
                {(isCreating || isUpdating) ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Save className="h-4 w-4 mr-2" />
                )}
                {editingNoteId ? "Update" : "Save Note"}
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Notes List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {notes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <FileText className="h-8 w-8 text-muted-foreground/50" />
            </div>
            <p className="text-muted-foreground font-medium mb-1">No notes yet</p>
            <p className="text-sm text-muted-foreground/70 max-w-[200px]">
              Start writing notes to capture important moments in your learning
            </p>
          </div>
        ) : (
          notes.map((note) => {
            const isEditing = editingNoteId === note.id;
            
            return (
              <Card 
                key={note.id} 
                className={cn(
                  "group border transition-all",
                  isEditing ? "border-primary ring-1 ring-primary" : "hover:border-muted-foreground/30"
                )}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    {/* Timestamp Badge */}
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-primary/5 flex flex-col items-center justify-center border border-primary/10">
                        <Clock className="h-4 w-4 text-primary/60" />
                        <span className="text-xs font-medium text-primary mt-1">
                          {formatTime(note.timestamp)}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-muted-foreground">
                          {formatDate(note.createdAt)}
                        </span>
                        {isEditing && (
                          <span className="text-[10px] font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                            Editing
                          </span>
                        )}
                      </div>
                      
                      {isEditing ? (
                        <div className="space-y-2">
                          <Textarea
                            value={newNote}
                            onChange={(e) => setNewNote(e.target.value)}
                            className="min-h-[80px] text-sm"
                            autoFocus
                          />
                          <div className="flex gap-2">
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={handleCancel}
                              className="h-8 text-xs"
                            >
                              Cancel
                            </Button>
                            <Button 
                              size="sm" 
                              onClick={handleUpdateNote}
                              disabled={!newNote.trim() || isUpdating}
                              className="h-8 text-xs bg-primary hover:bg-primary/90"
                            >
                              {isUpdating ? <Loader2 className="h-3 w-3 mr-1 animate-spin" /> : <Check className="h-3 w-3 mr-1" />}
                              Save
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-foreground/90 leading-relaxed">
                          {note.content}
                        </p>
                      )}
                    </div>

                    {/* Actions */}
                    {!isEditing && (
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10"
                          onClick={() => handleEditNote(note.id, note.content)}
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          disabled={isDeleting}
                          className="h-8 w-8 text-muted-foreground hover:text-red-500 hover:bg-red-50"
                          onClick={() => handleDeleteNote(note.id)}
                        >
                          {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      {/* Footer */}
      {notes.length > 0 && (
        <div className="border-t p-3 bg-muted/30">
          <p className="text-xs text-center text-muted-foreground">
            Notes are synced securely with your account
          </p>
        </div>
      )}
    </div>
  );
}