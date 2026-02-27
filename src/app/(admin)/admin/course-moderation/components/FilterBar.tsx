import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Filter, Calendar, ListFilter, XCircle } from "lucide-react";

export default function FilterBar() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div className="flex flex-wrap items-center gap-3">
        <Select defaultValue="all">
          <SelectTrigger className="w-[180px] bg-card border-border shadow-sm h-11 text-muted-foreground focus:ring-1 focus:ring-orange-500/20">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              <SelectValue placeholder="All Categories" />
            </div>
          </SelectTrigger>
          <SelectContent className="bg-popover border-border">
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="tech">Technology</SelectItem>
            <SelectItem value="business">Business</SelectItem>
            <SelectItem value="lang">Language</SelectItem>
            <SelectItem value="agri">Agriculture</SelectItem>
          </SelectContent>
        </Select>

        <Select defaultValue="7days">
          <SelectTrigger className="w-[180px] bg-card border-border shadow-sm h-11 text-muted-foreground focus:ring-1 focus:ring-orange-500/20">
             <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <SelectValue placeholder="Last 7 Days" />
            </div>
          </SelectTrigger>
          <SelectContent className="bg-popover border-border">
            <SelectItem value="today">Today</SelectItem>
            <SelectItem value="7days">Last 7 Days</SelectItem>
            <SelectItem value="30days">Last 30 Days</SelectItem>
          </SelectContent>
        </Select>

        <Select defaultValue="newest">
          <SelectTrigger className="w-[180px] bg-card border-border shadow-sm h-11 text-muted-foreground focus:ring-1 focus:ring-orange-500/20">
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

      <Button variant="ghost" className="text-primary hover:text-primary/90 hover:bg-primary/10 gap-2 h-11 font-medium">
        <XCircle className="h-4 w-4" />
        Clear Filters
      </Button>
    </div>
  );
}
