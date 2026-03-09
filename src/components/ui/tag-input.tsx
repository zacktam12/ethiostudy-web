import * as React from "react";
import { X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface TagInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  placeholder?: string;
  tags: string[];
  setTags: React.Dispatch<React.SetStateAction<string[]>>;
}

const TagInput = React.forwardRef<HTMLInputElement, TagInputProps>(
  ({ className, placeholder, tags, setTags, onBlur, ...props }, ref) => {
    const [inputValue, setInputValue] = React.useState("");

    const addPendingTag = () => {
      const newTag = inputValue.trim();
      if (newTag && !tags.includes(newTag)) {
        setTags([...tags, newTag]);
      }
      setInputValue("");
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setInputValue(e.target.value);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" || e.key === ",") {
        e.preventDefault();
        addPendingTag();
      } else if (
        e.key === "Backspace" &&
        !inputValue &&
        tags.length > 0
      ) {
        e.preventDefault();
        const newTags = [...tags];
        newTags.pop();
        setTags(newTags);
      }
    };

    const removeTag = (tagToRemove: string) => {
      setTags(tags.filter((tag) => tag !== tagToRemove));
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      addPendingTag();
      if (onBlur) {
        onBlur(e);
      }
    };

    return (
      <div
        className={cn(
          "flex min-h-10 w-full flex-wrap items-center gap-2 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background",
          props.disabled && "cursor-not-allowed opacity-50 bg-muted/50 text-muted-foreground",
          className
        )}
      >
        {tags.map((tag) => (
          <Badge key={tag} variant="secondary" className="gap-1 rounded-sm px-2 font-normal">
            {tag}
            {!props.disabled && (
              <button
                type="button"
                className="ml-1 rounded-full outline-none ring-offset-background focus:ring-2 focus:ring-ring focus:ring-offset-2 hover:bg-muted"
                onClick={() => removeTag(tag)}
              >
                <X className="h-3 w-3 text-muted-foreground hover:text-foreground" />
                <span className="sr-only">Remove {tag}</span>
              </button>
            )}
          </Badge>
        ))}
        <input
          {...props}
          ref={ref}
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
          className="flex-1 bg-transparent placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed"
          placeholder={tags.length === 0 ? placeholder : ""}
        />
      </div>
    );
  }
);

TagInput.displayName = "TagInput";

export { TagInput };
