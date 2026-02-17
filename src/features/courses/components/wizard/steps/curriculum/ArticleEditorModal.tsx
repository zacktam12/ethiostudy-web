"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { RichTextEditor } from "@/components/ui/rich-text-editor";
import { useState, useEffect } from "react";
import { FileText } from "lucide-react";

interface ArticleEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialContent: string;
  onSave: (content: string) => void;
  title?: string;
}

export function ArticleEditorModal({
  isOpen,
  onClose,
  initialContent,
  onSave,
  title = "Article Content"
}: ArticleEditorModalProps) {
  const [content, setContent] = useState(initialContent);

  // Reset content when modal opens with new initialContent
  useEffect(() => {
    setContent(initialContent);
  }, [initialContent, isOpen]);

  const handleSave = () => {
    onSave(content);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-md">
                <FileText className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </div>
            Edit {title}
          </DialogTitle>
          <DialogDescription>
            Use the rich text editor below to format your article content.
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex-1 overflow-y-auto py-4">
            <RichTextEditor 
                value={content} 
                onChange={setContent} 
                className="min-h-[400px]"
                minHeight="min-h-[400px]"
                placeholder="Start writing your article lesson here..."
            />
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save Content
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
