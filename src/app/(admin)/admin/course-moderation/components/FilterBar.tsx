import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Filter, ListFilter, XCircle } from "lucide-react";

interface FilterBarProps {
  status: string;
  onStatusChange: (value: string) => void;
  onClear: () => void;
}

export default function FilterBar({ 
  status, 
  onStatusChange,
  onClear 
}: FilterBarProps) {
  return (
    <div className="flex items-stretch sm:items-center justify-between gap-4 mb-6">
      <div className="flex  items-stretch sm:items-center gap-3">


        <Select value={status} onValueChange={onStatusChange}>
          <SelectTrigger className="w-full sm:w-[180px] bg-card border-border border-2 shadow-sm h-11 text-muted-foreground focus:ring-1 focus:ring-primary/20">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              <SelectValue placeholder="All Status" />
            </div>
          </SelectTrigger>
          <SelectContent className="bg-popover border-border">
            <SelectItem value="ALL">All Status</SelectItem>
            <SelectItem value="PENDING_REVIEW">Pending Review</SelectItem>
            <SelectItem value="PUBLISHED">Published</SelectItem>
            <SelectItem value="REJECTED">Rejected</SelectItem>
            <SelectItem value="DRAFT">Draft</SelectItem>
          </SelectContent>
        </Select>

        <Select defaultValue="newest">
          <SelectTrigger className="w-full sm:w-[180px] bg-card border-border border-2 shadow-sm h-11 text-muted-foreground focus:ring-1 focus:ring-primary/20">
             <div className="flex items-center gap-2">
              <ListFilter className="h-4 w-4" />
              <SelectValue placeholder="Newest First" />
            </div>
          </SelectTrigger>
          <SelectContent className="bg-popover border-border">
            <SelectItem value="newest">Newest First</SelectItem>
            <SelectItem value="oldest">Oldest First</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button 
        variant="ghost" 
        className="text-primary hover:text-primary/90 hover:bg-primary/10 gap-2 h-11 font-medium justify-center sm:justify-start"
        onClick={onClear}
      >
        <XCircle className="h-4 w-4" />
        <span className=" hidden sm:block">Clear Filters</span>
      </Button>
    </div>
  );
}
