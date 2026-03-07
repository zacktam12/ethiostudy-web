"use client";

import { Teacher } from "../_data/mockTeacher";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { MapPin, Mail, Globe, Linkedin, Twitter, GraduationCap, Briefcase } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface TeacherSidebarProps {
  teacher: Teacher;
}

export function TeacherSidebar({ teacher }: TeacherSidebarProps) {
  return (
    <div className="flex flex-col gap-6">
      {/* Avatar & Connect */}
      <div className="flex flex-col items-center md:items-start">
        <Avatar className="w-32 h-32 md:w-full md:h-auto md:aspect-square mb-6 border border-border shadow-sm">
          <AvatarImage src={teacher.avatar} alt={teacher.name} className="object-cover" />
          <AvatarFallback className="text-4xl bg-muted text-muted-foreground">
            {teacher.name.charAt(0)}
          </AvatarFallback>
        </Avatar>

        <Button className="w-full font-medium shadow-sm transition-transform hover:scale-[1.02]" asChild>
          <a href={`mailto:contact@${teacher.name.replace(/\s+/g, "").toLowerCase()}.com`}>
            <Mail className="w-4 h-4 mr-2" />
            Connect via Email
          </a>
        </Button>
      </div>

      {/* Info List */}
      <div className="space-y-4 pt-4 border-t border-border">
        <h3 className="font-semibold text-foreground text-sm uppercase tracking-wider">About</h3>
        <div className="flex items-start gap-3 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{teacher.location}</span>
        </div>
        <div className="flex items-start gap-3 text-sm text-muted-foreground">
          <GraduationCap className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{teacher.educationLabel}</span>
        </div>
        <div className="flex items-start gap-3 text-sm text-muted-foreground">
          <Briefcase className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{teacher.stats.experience} Experience</span>
        </div>
      </div>

      {/* Social Links */}
      <div className="space-y-4 pt-4 border-t border-border">
        <h3 className="font-semibold text-foreground text-sm uppercase tracking-wider">On the Web</h3>
        <div className="flex flex-col gap-2">
          {teacher.socialLinks?.website && (
            <a 
              href={teacher.socialLinks.website} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Globe className="w-4 h-4 shrink-0" />
              <span className="truncate">Website</span>
            </a>
          )}
          {teacher.socialLinks?.linkedin && (
            <a 
              href={teacher.socialLinks.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin className="w-4 h-4 shrink-0" />
              <span>LinkedIn</span>
            </a>
          )}
          {teacher.socialLinks?.twitter && (
            <a 
              href={teacher.socialLinks.twitter} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Twitter className="w-4 h-4 shrink-0" />
              <span>Twitter</span>
            </a>
          )}
        </div>
      </div>

      {/* Expertise */}
      {teacher.expertise && teacher.expertise.length > 0 && (
        <div className="space-y-4 pt-4 border-t border-border">
          <h3 className="font-semibold text-foreground text-sm uppercase tracking-wider">Expertise</h3>
          <div className="flex flex-wrap gap-2">
            {teacher.expertise.map((skill, index) => (
              <Badge key={index} variant="secondary" className="font-normal bg-muted hover:bg-muted text-muted-foreground">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
