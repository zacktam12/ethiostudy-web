"use client";

import { PublicTeacherProfile } from "@/features/teacher/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Mail, Globe, Linkedin, Twitter } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getAvatarUrl } from "@/lib/utils";

interface TeacherSidebarProps {
  teacher: PublicTeacherProfile;
}

export function TeacherSidebar({ teacher }: TeacherSidebarProps) {
  return (
    <div className="flex flex-col gap-8">

      {/* Avatar */}
      <div className="flex flex-col items-center text-center">

        <Avatar className="w-32 h-32 rounded-xl border border-border shadow-sm">
          <AvatarImage
            src={getAvatarUrl(teacher.avatar)}
            alt={teacher.name}
            className="object-cover"
          />
          <AvatarFallback className="text-4xl bg-muted text-muted-foreground">
            {teacher.name.charAt(0)}
          </AvatarFallback>
        </Avatar>

        <Button
          className="w-full mt-6 font-medium"
          asChild
          disabled={!teacher.socialLinks?.email}
        >
          {teacher.socialLinks?.email ? (
            <a href={`mailto:${teacher.socialLinks.email}`}>
              <Mail className="w-4 h-4 mr-2" />
              Connect via Email
            </a>
          ) : (
            <span className="opacity-50 cursor-not-allowed flex items-center justify-center">
              <Mail className="w-4 h-4 mr-2" />
              Connect via Email
            </span>
          )}
        </Button>

      </div>

      {/* Social Links */}
      <div className="space-y-4 border-t pt-6">

        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          On the Web
        </h3>

        <div className="flex flex-col gap-3">

          {teacher.socialLinks?.website && (
            <a
              href={teacher.socialLinks.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Globe className="w-4 h-4" />
              Website
            </a>
          )}

          {teacher.socialLinks?.linkedin && (
            <a
              href={teacher.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
          )}

          {teacher.socialLinks?.twitter && (
            <a
              href={teacher.socialLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Twitter className="w-4 h-4" />
              Twitter
            </a>
          )}

        </div>

      </div>

      {/* Expertise */}
      {teacher.expertise && teacher.expertise.length > 0 && (
        <div className="space-y-4 border-t pt-6">

          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Expertise
          </h3>

          <div className="flex flex-wrap gap-2">
            {teacher.expertise.map((skill, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="text-xs font-normal"
              >
                {skill}
              </Badge>
            ))}
          </div>

        </div>
      )}
    </div>
  );
}