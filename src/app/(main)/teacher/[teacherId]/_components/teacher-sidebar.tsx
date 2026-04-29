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
    <div className="flex flex-col gap-6 md:gap-8">
      <div className="flex flex-col items-center text-center">
        <div className="relative group">
          <Avatar className="w-32 h-32 md:w-40 md:h-40 rounded-2xl border-2 border-background shadow-xl relative">
            <AvatarImage
              src={getAvatarUrl(teacher.avatar)}
              alt={teacher.name}
              className="object-cover"
            />
            <AvatarFallback className="text-4xl bg-muted text-muted-foreground font-bold">
              {teacher.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
        </div>

        <div className="mt-6 lg:hidden">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            {teacher.name}
          </h1>
          <p className="mt-1 text-base font-medium text-primary uppercase tracking-wider">
            {teacher.title}
          </p>
        </div>

        <Button
          className="w-full mt-8 h-12 font-bold rounded-xl shadow-sm hover:shadow-md transition-all"
          asChild
          disabled={!teacher.socialLinks?.email}
        >
          {teacher.socialLinks?.email ? (
            <a href={`mailto:${teacher.socialLinks.email}`}>
              <Mail className="w-4 h-4 mr-2" />
              Connect with Instructor
            </a>
          ) : (
            <span className="opacity-50 cursor-not-allowed flex items-center justify-center">
              <Mail className="w-4 h-4 mr-2" />
              Email Unavailable
            </span>
          )}
        </Button>
      </div>

      {/* Social Links & Web */}
      <div className="space-y-4 border-t border-border pt-6">
        <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground text-center lg:text-left">
          Digital Presence
        </h3>

        <div className="flex justify-center lg:justify-start gap-4 lg:flex-col lg:gap-3">
          {teacher.socialLinks?.website && (
            <a
              href={teacher.socialLinks.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center lg:justify-start gap-3 p-3 lg:p-0 rounded-xl bg-muted/50 lg:bg-transparent text-muted-foreground hover:text-primary transition-all group"
              title="Website"
            >
              <Globe className="w-5 h-5 lg:w-4 lg:h-4 group-hover:scale-110 transition-transform" />
              <span className="hidden lg:inline text-sm font-medium">Website</span>
            </a>
          )}

          {teacher.socialLinks?.linkedin && (
            <a
              href={teacher.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center lg:justify-start gap-3 p-3 lg:p-0 rounded-xl bg-muted/50 lg:bg-transparent text-muted-foreground hover:text-primary transition-all group"
              title="LinkedIn"
            >
              <Linkedin className="w-5 h-5 lg:w-4 lg:h-4 group-hover:scale-110 transition-transform" />
              <span className="hidden lg:inline text-sm font-medium">LinkedIn</span>
            </a>
          )}

          {teacher.socialLinks?.twitter && (
            <a
              href={teacher.socialLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center lg:justify-start gap-3 p-3 lg:p-0 rounded-xl bg-muted/50 lg:bg-transparent text-muted-foreground hover:text-primary transition-all group"
              title="Twitter"
            >
              <Twitter className="w-5 h-5 lg:w-4 lg:h-4 group-hover:scale-110 transition-transform" />
              <span className="hidden lg:inline text-sm font-medium">Twitter</span>
            </a>
          )}
        </div>
      </div>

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