"use client";

import React, { useState } from "react";
import { useNotes } from "@/features/learning/hooks/notes/useNotes";
import { useCreateNote } from "@/features/learning/hooks/notes/useCreateNote";
import { useUpdateNote } from "@/features/learning/hooks/notes/useUpdateNote";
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
import { useDeleteNote } from "../hooks/notes/useDeleteNote";
import { Badge } from "@/components/ui/badge";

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
    <div className="flex flex-col h-full bg-card rounded-xl border overflow-hidden">
      <div className="flex items-center justify-between gap-4 p-5 sm:p-8 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary/5 border border-primary/10">
            <BookOpen className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground">My Learning Notes</h3>
            <p className="text-xs sm:text-sm text-muted-foreground">Capture your insights</p>
          </div>
        </div>
        
        <div className="flex items-center">
          {isLoading ? (
            <Loader2 className="h-4 w-4 text-primary animate-spin" />
          ) : (
            <Badge variant="outline" className="px-3 py-1 bg-background font-bold text-[10px] uppercase tracking-widest">
              {notes.length} {notes.length === 1 ? "Note" : "Notes"}
            </Badge>
          )}
        </div>
      </div>
      

      {/* Note Input Area */}
      <div className="p-4 border-b bg-gradient-to-b from-muted/30 to-card">
        {!isWriting ? (
          <button
            onClick={() => setIsWriting(true)}
            className="w-full flex items-center gap-3 p-3 rounded-lg border border-dashed border-border hover:border-primary hover:bg-primary/5 transition-colors group"
          >
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 shrink-0">
              <Plus className="h-4 w-4 text-primary" />
            </div>
            <span className="text-xs sm:text-sm font-medium text-muted-foreground group-hover:text-primary text-left">
              Take a note at {formatTime(currentTimestamp)}
            </span>
          </button>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-1 rounded-full">
                {editingNoteId ? "Editing" : `Point: ${formatTime(currentTimestamp)}`}
              </span>
              <button
                onClick={handleCancel}
                className="text-muted-foreground hover:text-foreground p-1 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            
            <Textarea
              placeholder="What's the key takeaway here?"
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              className="min-h-[100px] sm:min-h-[120px] text-sm resize-none border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-xl"
              autoFocus
            />
            
            <div className="flex justify-end gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleCancel}
                className="h-9 rounded-xl px-4 text-xs font-bold"
              >
                Cancel
              </Button>
              <Button 
                size="sm" 
                onClick={editingNoteId ? handleUpdateNote : handleAddNote}
                disabled={!newNote.trim() || isCreating || isUpdating}
                className="h-9 rounded-xl px-4 bg-primary hover:bg-primary/90 text-xs font-bold"
              >
                {(isCreating || isUpdating) ? (
                  <Loader2 className="h-3.5 w-3.5 mr-2 animate-spin" />
                ) : (
                  <Save className="h-3.5 w-3.5 mr-2" />
                )}
                {editingNoteId ? "Update" : "Save Note"}
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Notes List */}
      <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3">
        {notes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
              <FileText className="h-8 w-8 text-muted-foreground/30" />
            </div>
            <p className="text-muted-foreground font-bold text-sm uppercase tracking-wide mb-1">No notes yet</p>
            <p className="text-xs text-muted-foreground/60 max-w-[200px] leading-relaxed">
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
                  "group border rounded-xl transition-all",
                  isEditing ? "border-primary ring-1 ring-primary/20 bg-primary/5" : "hover:border-primary/30"
                )}
              >
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-start gap-3">
                    {/* Timestamp Badge */}
                    <div className="shrink-0">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/5 flex flex-col items-center justify-center border border-primary/10">
                        <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-primary/60" />
                        <span className="text-[10px] sm:text-xs font-bold text-primary mt-0.5">
                          {formatTime(note.timestamp)}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[9px] sm:text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest">
                          {formatDate(note.createdAt)}
                        </span>
                        {isEditing && (
                          <span className="text-[9px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full uppercase tracking-widest">
                            Editing
                          </span>
                        )}
                      </div>
                      
                      {isEditing ? (
                        <div className="space-y-2 mt-2">
                          <Textarea
                            value={newNote}
                            onChange={(e) => setNewNote(e.target.value)}
                            className="min-h-[80px] text-sm rounded-lg"
                            autoFocus
                          />
                          <div className="flex gap-2">
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={handleCancel}
                              className="h-8 text-[10px] font-bold rounded-lg px-3"
                            >
                              Cancel
                            </Button>
                            <Button 
                              size="sm" 
                              onClick={handleUpdateNote}
                              disabled={!newNote.trim() || isUpdating}
                              className="h-8 text-[10px] font-bold rounded-lg px-3 bg-primary hover:bg-primary/90"
                            >
                              {isUpdating ? <Loader2 className="h-3 w-3 mr-1 animate-spin" /> : <Check className="h-3 w-3 mr-1" />}
                              Save
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed break-words">
                          {note.content}
                        </p>
                      )}
                    </div>

                    {/* Actions */}
                    {!isEditing && (
                      <div className="flex items-center gap-0.5 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shrink-0">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-lg"
                          onClick={() => handleEditNote(note.id, note.content)}
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          disabled={isDeleting}
                          className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/5 rounded-lg"
                          onClick={() => handleDeleteNote(note.id)}
                        >
                          {isDeleting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Trash2 className="h-3.5 w-3.5" />}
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
        <div className="border-t py-2 px-4 bg-muted/30">
          <p className="text-[10px] font-bold text-center text-muted-foreground/50 uppercase tracking-widest">
            Synced with your account
          </p>
        </div>
      )}
    </div>
  );
}