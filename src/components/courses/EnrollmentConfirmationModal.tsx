"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2, BookOpen, CheckCircle } from "lucide-react";
import { Course } from "@/features/courses/types";

interface EnrollmentConfirmationModalProps {
  course: Course;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading: boolean;
}

export function EnrollmentConfirmationModal({
  course,
  isOpen,
  onClose,
  onConfirm,
  isLoading,
}: EnrollmentConfirmationModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-center">
          <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <BookOpen className="h-8 w-8 text-primary" />
          </div>
          <DialogTitle className="text-xl">Confirm Enrollment</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            You are about to enroll in the following course:
          </DialogDescription>
        </DialogHeader>

        <div className="bg-muted rounded-lg p-4 my-4">
          <h4 className="font-semibold text-foreground">{course.title}</h4>
          <p className="text-sm text-muted-foreground mt-1">
            {course.shortDescription || course.description.slice(0, 100)}...
          </p>
          <div className="flex items-center gap-4 mt-3 text-sm">
            <span className="text-muted-foreground">
              By: {course.teacher.name}
            </span>
            <span className="text-muted-foreground">•</span>
            <span className="font-medium text-green-600">Free</span>
          </div>
        </div>

        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-green-500" />
            <span>Full lifetime access to course content</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-green-500" />
            <span>Certificate of completion</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-green-500" />
            <span>Access on mobile and desktop</span>
          </div>
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-3 mt-6">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
            className="w-full sm:w-auto"
          >
            Cancel
          </Button>
          <Button
            onClick={onConfirm}
            disabled={isLoading}
            className="w-full sm:w-auto"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Enrolling...
              </>
            ) : (
              "Confirm Enrollment"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
