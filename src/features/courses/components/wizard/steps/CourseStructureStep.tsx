"use client";

import { useFormContext } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  ChevronsUpDown, 
  BookOpen, 
  BarChart, 
  Globe, 
  FolderTree,
  Type,
  AlignLeft,
  Languages,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function CourseStructureStep() {
  const { control } = useFormContext();

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      
      {/* Course Identity Card */}
      <div className="bg-card rounded-xl border border-border p-6 space-y-6">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground">Course Identity</h3>
            <p className="text-sm text-muted-foreground">The core information that defines your course</p>
          </div>
        </div>

        <Separator />

        <div className="space-y-5">
          <FormField
            control={control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-center justify-between">
                  <FormLabel className="text-sm font-medium text-foreground flex items-center gap-1.5">
                    <Type className="w-4 h-4 text-muted-foreground" />
                    Course Title
                  </FormLabel>
                  <span className="text-xs text-muted-foreground">
                    {field.value?.length || 0}/60
                  </span>
                </div>
                <FormControl>
                  <Input 
                    placeholder="e.g., Introduction to Ethiopian History" 
                    className="h-11 bg-background border-input border-gray-300 dark:border-gray-600 focus:border-primary focus:ring-primary text-base" 
                    maxLength={60}
                    {...field} 
                  />
                </FormControl>
                <FormDescription className="text-xs text-muted-foreground">
                  Clear, descriptive, and search-optimized (required)
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name="subtitle"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-center justify-between">
                  <FormLabel className="text-sm font-medium text-foreground flex items-center gap-1.5">
                    <AlignLeft className="w-4 h-4 text-muted-foreground" />
                    Subtitle
                  </FormLabel>
                   <span className="text-xs text-muted-foreground">
                    {field.value?.length || 0}/120
                  </span>
                </div>
                <FormControl>
                  <Input 
                    placeholder="e.g., Master the fundamentals in 4 weeks" 
                    className="h-11 bg-background border-input border-gray-300 dark:border-gray-600 focus:border-primary focus:ring-primary text-base" 
                    maxLength={120}
                    {...field} 
                  />
                </FormControl>
                <FormDescription className="text-xs text-muted-foreground">
                  A compelling subtitle that highlights the value proposition
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </div>

      {/* Classification Card */}
      <div className="bg-card rounded-xl border border-border p-6 space-y-6">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-course-skill/10 flex items-center justify-center flex-shrink-0">
            <FolderTree className="w-5 h-5 text-course-skill" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground">Course Classification</h3>
            <p className="text-sm text-muted-foreground">Help students discover your course</p>
          </div>
        </div>

        <Separator />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Category */}
          <FormField
            control={control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-foreground flex items-center gap-1.5">
                  <FolderTree className="w-4 h-4 text-muted-foreground" />
                  Category
                </FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-11 bg-background border-input border-gray-300 dark:border-gray-600 text-sm">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="History">History & Culture</SelectItem>
                    <SelectItem value="development">Software Development</SelectItem>
                    <SelectItem value="business">Business & Entrepreneurship</SelectItem>
                    <SelectItem value="design">Design & Creative</SelectItem>
                    <SelectItem value="marketing">Marketing & Sales</SelectItem>
                    <SelectItem value="language">Language Learning</SelectItem>
                  </SelectContent>
                </Select>
                <FormDescription className="text-xs text-muted-foreground">
                  Choose the most relevant category
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Level */}
          <FormField
            control={control}
            name="level"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-foreground flex items-center gap-1.5">
                  <BarChart className="w-4 h-4 text-muted-foreground" />
                  Difficulty Level
                </FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-11 bg-background border-input border-gray-300 dark:border-gray-600 text-sm">
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="BEGINNER">Beginner</SelectItem>
                    <SelectItem value="INTERMEDIATE">Intermediate</SelectItem>
                    <SelectItem value="ADVANCED">Advanced</SelectItem>
                    <SelectItem value="ALL_LEVELS">All Levels</SelectItem>
                  </SelectContent>
                </Select>
                <FormDescription className="text-xs text-muted-foreground">
                  Set the appropriate difficulty level
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Languages - Multi-select */}
          <FormField
            control={control}
            name="language"
            render={({ field }) => (
              <FormItem className="md:col-span-2">
                <FormLabel className="text-sm font-medium text-foreground flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-muted-foreground" />
                  Course Languages
                </FormLabel>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        role="combobox"
                        className={cn(
                          "w-full h-11 justify-between bg-background border-input border-gray-300 dark:border-gray-600 text-sm font-normal",
                          "hover:bg-accent hover:text-accent-foreground",
                          !field.value?.length && "text-muted-foreground"
                        )}
                      >
                        <span className="flex items-center gap-2">
                          <Languages className="w-4 h-4 text-muted-foreground" />
                          {field.value?.length > 0
                            ? field.value.join(", ")
                            : "Select languages"}
                        </span>
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 text-muted-foreground" />
                      </Button>
                    </FormControl>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-[300px] p-2" align="start">
                    <p className="text-xs font-medium text-muted-foreground px-2 py-1.5">
                      Select one or more languages
                    </p>
                    {["Amharic", "English", "Oromiffa", "Tigrinya", "Somali"].map((lang) => (
                      <DropdownMenuCheckboxItem
                        key={lang}
                        className="capitalize text-sm py-2"
                        checked={field.value?.includes(lang)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            field.onChange([...(field.value || []), lang]);
                          } else {
                            field.onChange(
                              field.value?.filter((value: string) => value !== lang)
                            );
                          }
                        }}
                      >
                        {lang}
                      </DropdownMenuCheckboxItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <FormDescription className="text-xs text-muted-foreground flex items-center gap-1.5">
                  Select all languages your course is taught in
                </FormDescription>
                {field.value?.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {field.value.map((lang: string) => (
                      <span
                        key={lang}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-accent/50 text-xs font-medium text-accent-foreground border border-border"
                      >
                        {lang}
                        <button
                          type="button"
                          onClick={() => {
                            field.onChange(
                              field.value?.filter((v: string) => v !== lang)
                            );
                          }}
                          className="ml-1 hover:text-destructive transition-colors"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </div>
    </div>
  );
}