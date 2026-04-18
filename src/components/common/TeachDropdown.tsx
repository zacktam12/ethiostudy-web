"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Video, Users, DollarSign, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

const BENEFITS = [
  {
    icon: <Video className="h-5 w-5" />,
    title: "Teach your way",
    description: "Record and share your expertise",
  },
  {
    icon: <Users className="h-5 w-5" />,
    title: "Reach students",
    description: "Connect with learners in Ethiopia",
  },
  {
    icon: <DollarSign className="h-5 w-5" />,
    title: "Earn money",
    description: "Get paid for your knowledge",
  },
  {
    icon: <Award className="h-5 w-5" />,
    title: "Grow your brand",
    description: "Build your reputation",
  },
];

interface TeachDropdownProps {
  label?: string;
}

export function TeachDropdown({ label = "Teach on EthioStudy" }: TeachDropdownProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={wrapperRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={() => setIsOpen(true)}
        className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        {label}
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div 
          className="absolute top-full right-0 mt-1 w-[400px] bg-popover text-popover-foreground rounded-lg border shadow-xl z-50 overflow-hidden"
          onMouseLeave={() => setIsOpen(false)}
        >
          {/* Hero Section */}
          <div className="p-6 bg-gradient-to-br from-primary/10 via-primary/5 to-background">
            <h3 className="text-lg font-semibold mb-2">
              Turn what you know into an opportunity
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Reach thousands of students in Ethiopia and help them build their careers.
            </p>
            <Button 
              onClick={() => {
                router.push("/teacher-apply");
                setIsOpen(false);
              }}
              className="w-full"
            >
              Learn more
            </Button>
          </div>

          {/* Benefits Grid */}
          <div className="p-4 grid grid-cols-2 gap-3">
            {BENEFITS.map((benefit) => (
              <div key={benefit.title} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted transition-colors">
                <div className="text-primary shrink-0">
                  {benefit.icon}
                </div>
                <div>
                  <h4 className="text-sm font-medium">{benefit.title}</h4>
                  <p className="text-xs text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="px-4 py-3 border-t bg-muted/30">
            <button
              onClick={() => {
                router.push("/teacher-apply");
                setIsOpen(false);
              }}
              className="text-sm text-primary hover:underline font-medium"
            >
              Become an instructor →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
