"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Edit2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Category } from "../types";
import { useDeleteCategory } from "../hooks/useCategories";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CategoryForm } from "./CategoryForm";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

interface CategoryTableProps {
  categories: Category[];
}

export function CategoryTable({ categories }: CategoryTableProps) {
  const deleteMutation = useDeleteCategory();
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [viewingCategory, setViewingCategory] = useState<Category | null>(null);

  const handleDelete = async (category: Category) => {
    if ((category.courseCount || 0) > 0) {
      return;
    }
    
    try {
      await deleteMutation.mutateAsync(category.id);
    } catch (error) {
      console.error("Failed to delete category:", error);
    }
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Slug</TableHead>
            <TableHead>Parent</TableHead>
            <TableHead>Courses</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {categories.map((category) => (
            <TableRow 
              key={category.id} 
              className="cursor-pointer hover:bg-muted/50"
              onClick={() => setViewingCategory(category)}
            >
              <TableCell className="font-medium">{category.name}</TableCell>
              <TableCell>{category.slug}</TableCell>
              <TableCell>
                {categories.find((c) => c.id === category.parentId)?.name || "-"}
              </TableCell>
              <TableCell>{category.courseCount || 0}</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                  <Dialog open={isDialogOpen && editingCategory?.id === category.id} onOpenChange={(open) => {
                      if (!open) setEditingCategory(null);
                      setIsDialogOpen(open);
                  }}>
                    <DialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                            e.stopPropagation();
                            setEditingCategory(category);
                            setIsDialogOpen(true);
                        }}
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-h-[90vh] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                      <DialogHeader>
                        <DialogTitle>Edit Category</DialogTitle>
                      </DialogHeader>
                      {editingCategory && (
                        <CategoryForm
                          initialData={editingCategory}
                          onSuccess={() => setIsDialogOpen(false)}
                        />
                      )}
                    </DialogContent>
                  </Dialog>

                  {(category.courseCount || 0) > 0 ? (
                    <div 
                      className="inline-block" 
                      title="Cannot delete category with active courses"
                      onClick={(e) => {
                        e.stopPropagation();
                        toast.error("Cannot delete category with active courses");
                      }}
                    >
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        disabled
                        className="text-red-500/50 cursor-not-allowed"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-red-500 hover:text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent onClick={(e) => e.stopPropagation()}>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the category
                            "{category.name}".
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel onClick={(e) => e.stopPropagation()}>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(category);
                            }}
                            className="bg-red-500 hover:bg-red-600"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
          {categories.length === 0 && (
            <TableRow>
              <TableCell colSpan={5} className="h-24 text-center">
                No categories found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <Dialog open={!!viewingCategory} onOpenChange={(open) => !open && setViewingCategory(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <DialogHeader>
            <DialogTitle>Category Details</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
             <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-sm text-muted-foreground">Name</h4>
                  <p>{viewingCategory?.name}</p>
                </div>
                <div>
                   <h4 className="font-semibold text-sm text-muted-foreground">Slug</h4>
                   <p>{viewingCategory?.slug}</p>
                </div>
                <div className="col-span-2">
                   <h4 className="font-semibold text-sm text-muted-foreground">Description</h4>
                   <p className="whitespace-pre-wrap">{viewingCategory?.description || "-"}</p>
                </div>
                <div>
                   <h4 className="font-semibold text-sm text-muted-foreground">Parent Category</h4>
                   <p>{categories.find((c) => c.id === viewingCategory?.parentId)?.name || "None"}</p>
                </div>
                <div>
                   <h4 className="font-semibold text-sm text-muted-foreground">Courses</h4>
                   <p>{viewingCategory?.courseCount || 0}</p>
                </div>
                <div>
                   <h4 className="font-semibold text-sm text-muted-foreground">Created At</h4>
                   <p>{viewingCategory?.createdAt ? new Date(viewingCategory.createdAt).toLocaleDateString() : "-"}</p>
                </div>
                <div>
                   <h4 className="font-semibold text-sm text-muted-foreground">Last Updated</h4>
                   <p>{viewingCategory?.updatedAt ? new Date(viewingCategory.updatedAt).toLocaleDateString() : "-"}</p>
                </div>
             </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
