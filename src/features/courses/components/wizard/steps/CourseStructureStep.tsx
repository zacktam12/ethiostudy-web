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
  Check,
} from "lucide-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useCategories } from "@/features/categories/hooks/useCategories";

export function CourseStructureStep() {
  const { control, setValue } = useFormContext();
  const [open, setOpen] = useState(false);
  const { data: categories } = useCategories();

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
                    Short Description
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
                  A compelling short description that highlights the value proposition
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
                <Popover open={open} onOpenChange={setOpen}>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        className={cn(
                          "w-full h-11 justify-between bg-background border-input border-gray-300 dark:border-gray-600 text-sm font-normal",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value
                          ? categories?.find((category) => category.id === field.value)?.name
                          : "Select category"}
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
                    <Command>
                      <CommandInput placeholder="Search category..." />
                      <CommandList>
                        <CommandEmpty>No category found.</CommandEmpty>
                        <CommandGroup>
                          {categories?.map((category) => (
                            <CommandItem
                              key={category.id}
                              value={category.name}
                              onSelect={() => {
                                field.onChange(category.id);
                                setOpen(false);
                              }}
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  category.id === field.value ? "opacity-100" : "opacity-0"
                                )}
                              />
                              {category.name}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
                <FormDescription className="text-xs text-muted-foreground">
                  Choose the most relevant category
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Educational Level */}
          <FormField
            control={control}
            name="educationalLevel"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-foreground flex items-center gap-1.5">
                  <BarChart className="w-4 h-4 text-muted-foreground" />
                  Educational Level
                </FormLabel>
                <Select 
                  onValueChange={(val) => {
                    field.onChange(val);
                    // Reset grade level when educational level changes
                    setValue("gradeLevel", ""); 
                  }} 
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger className="h-11 bg-background border-input border-gray-300 dark:border-gray-600 text-sm">
                      <SelectValue placeholder="Select educational level" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="UNIVERSITY">University</SelectItem>
                    <SelectItem value="HIGH_SCHOOL">High School</SelectItem>
                    <SelectItem value="GENERAL">General</SelectItem>
                  </SelectContent>
                </Select>
                <FormDescription className="text-xs text-muted-foreground">
                  Select the target audience level
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Grade / Specific Level */}
          <FormField
            control={control}
            name="gradeLevel"
            render={({ field }) => {
              const { watch } = useFormContext();
              const educationalLevel = watch("educationalLevel");

              let options: { label: string; value: string }[] = [];

              if (educationalLevel === "UNIVERSITY") {
                options = [
                  { label: "Freshman", value: "Freshman" },
                  { label: "Senior", value: "Senior" },
                  { label: "Graduate", value: "Graduate" },
                ];
              } else if (educationalLevel === "HIGH_SCHOOL") {
                options = [
                  { label: "Grade 9", value: "9" },
                  { label: "Grade 10", value: "10" },
                  { label: "Grade 11", value: "11" },
                  { label: "Grade 12", value: "12" },
                ];
              } else if (educationalLevel === "GENERAL") {
                options = [
                  { label: "Beginner", value: "BEGINNER" },
                  { label: "Intermediate", value: "INTERMEDIATE" },
                  { label: "Advanced", value: "ADVANCED" },
                  { label: "All Levels", value: "ALL_LEVELS" },
                ];
              }

              return (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-foreground flex items-center gap-1.5">
                    <BarChart className="w-4 h-4 text-muted-foreground" />
                    Grade / Difficulty
                  </FormLabel>
                  <Select 
                    onValueChange={field.onChange} 
                    value={field.value} 
                    disabled={!educationalLevel || options.length === 0}
                  >
                    <FormControl>
                      <SelectTrigger className="h-11 bg-background border-input border-gray-300 dark:border-gray-600 text-sm">
                        <SelectValue placeholder="Select grade/level" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {options.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormDescription className="text-xs text-muted-foreground">
                    Specific grade or difficulty level
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              );
            }}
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