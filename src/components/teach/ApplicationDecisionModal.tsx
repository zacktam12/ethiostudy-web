"use client";

import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X, Check, LayoutDashboard, ArrowRight, AlertCircle, Sparkles } from "lucide-react";
import Link from "next/link";
import { cn, getAvatarUrl } from "@/lib/utils";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";

interface ApplicationDecisionModalProps {
  status: "approved" | "rejected";
  isOpen: boolean;
  onClose: () => void;
  rejectionReason?: string;
}

export function ApplicationDecisionModal({ status, isOpen, onClose, rejectionReason }: ApplicationDecisionModalProps) {
    const { user } = useAuth();
    if (!isOpen) return null;

    const isApproved = status === "approved";
    const firstName = user?.name?.split(" ")[0] || "Teacher";


    // For the approved state, we want to match the uploaded design exactly
    if (isApproved) {
        return (
            <Dialog open={isOpen} onOpenChange={onClose}>
                <DialogContent showCloseButton={false} className="sm:max-w-[420px] p-0 overflow-hidden border-none shadow-2xl bg-white dark:bg-zinc-900 gap-0">
                     <button 
                        onClick={onClose}
                        className="absolute right-4 top-4 z-50 rounded-full bg-black/5 dark:bg-white/10 p-1 opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                    >
                        <X className="h-4 w-4" />
                        <span className="sr-only">Close</span>
                    </button>

                    {/* Content */}
                    <div className="flex flex-col items-center justify-center p-8 pt-12 pb-6 text-center">
                        
                        {/* Avatar/Image Section */}
                        <div className="relative mb-6">
                             {/* Decorative sparkle elements */}
                             <div className="absolute -left-10 -top-4 text-yellow-300 animate-pulse delay-75">
                                <Sparkles className="w-8 h-8 opacity-80" />
                             </div>
                             <div className="absolute -right-8 top-0 text-primary/30 dark:text-primary/30">
                                <Sparkles className="w-6 h-6 opacity-60" />
                             </div>

                             {/* Circle Border */}
                             <div className="relative">
                                {/* <div className="absolute inset-0 rounded-full border-4 border-primary/40 dark:border-primary/40 animate-spin-slow" style={{ animationDuration: '10s' }} /> */}
                                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white dark:border-zinc-900 shadow-xl relative z-10 bg-amber-100 flex items-center justify-center">
                                    <Avatar className="h-28 w-28 border-4 border-[#1F6B6D] bg-white">
                                        <AvatarImage src={user?.avatarUrl ? getAvatarUrl(user.avatarUrl) : undefined} alt={user?.name || "User"} />
                                        <AvatarFallback className="text-3xl font-bold text-[#0E4F51]">
                                            {(user?.name || user?.firstName || "U").charAt(0).toUpperCase()}
                                        </AvatarFallback>
                                    </Avatar>
                                </div>
                                <div className="absolute bottom-0 right-0 z-20 bg-primary text-primary-foreground rounded-full p-1 border-4 border-white dark:border-zinc-900 shadow-sm">
                                    <Check className="w-4 h-4 stroke-[4]" />
                                </div>
                             </div>
                        </div>

                        <DialogTitle className="text-2xl font-bold tracking-tight text-foreground mb-3 leading-tight">
                            Congratulations, {firstName}!<br />
                            You&apos;re Now a Verified<br />
                            Teacher
                        </DialogTitle>

                        
                        <DialogDescription className="text-sm text-center text-muted-foreground leading-relaxed mb-8 max-w-[280px] mx-auto">
                            Welcome to the Ethio-Study educator community. 
                            You can now start creating courses, managing students, and sharing your knowledge.
                        </DialogDescription>

                        <div className="w-full space-y-3 px-4">
                            <Link href="/instructor" className="block w-full">
                                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 h-11 rounded-xl font-semibold text-base transition-transform active:scale-95">
                                    <LayoutDashboard className="w-4 h-4 mr-2" />
                                    Go to Teacher Dashboard
                                </Button>
                            </Link>

                            <Link href="/instructor/create-course" className="block w-full">
                                <Button variant="ghost" className="w-full text-primary dark:text-primary/90 hover:text-primary hover:bg-primary/10 dark:hover:bg-primary/20 h-auto py-2 font-medium">
                                    Learn how to create your first course
                                    <ArrowRight className="w-4 h-4 ml-1" />
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Colorful Bottom Border */}
                    <div className="h-1.5 w-full flex mt-2">
                        <div className="h-full w-1/3 bg-primary" />
                        <div className="h-full w-1/3 bg-secondary" />
                        <div className="h-full w-1/3 bg-accent" />
                    </div>
                </DialogContent>
            </Dialog>
        );
    }

    // Rejected State
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent showCloseButton={false} className="sm:max-w-[420px] p-0 overflow-hidden border-none shadow-2xl bg-white dark:bg-zinc-900 gap-0">
                  <button 
                        onClick={onClose}
                        className="absolute right-4 top-4 z-50 rounded-full bg-black/5 dark:bg-white/10 p-1 opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                    >
                        <X className="h-4 w-4" />
                        <span className="sr-only">Close</span>
                    </button>

                 <div className="flex flex-col items-center justify-center p-8 pt-12 pb-6 text-center">
                    <div className="relative mb-6">
                        <div className="w-20 h-20 rounded-full bg-destructive/10 dark:bg-destructive/20 flex items-center justify-center mb-2 animate-in zoom-in duration-300">
                             <AlertCircle className="w-10 h-10 text-destructive dark:text-destructive" />
                        </div>
                    </div>

                    <DialogTitle className="text-2xl font-bold tracking-tight text-foreground mb-3">
                        Application Update
                    </DialogTitle>
                    
                    <DialogDescription className="text-sm text-muted-foreground leading-relaxed mb-6">
                        Thank you for your interest in teaching with Ethio-Study. 
                        Unfortunately, your application was not approved at this time.
                    </DialogDescription>

                    {rejectionReason && (
                        <div className="w-full bg-destructive/5 dark:bg-destructive/10 border border-destructive/10 dark:border-destructive/20 rounded-lg p-4 mb-6 text-left">
                            <p className="text-xs font-semibold text-destructive dark:text-destructive mb-1 uppercase tracking-wider flex items-center gap-1">
                                <AlertCircle className="w-3 h-3" />
                                Reason for Rejection
                            </p>
                            <p className="text-sm text-destructive/90 dark:text-destructive/90 leading-snug">
                                {rejectionReason}
                            </p>
                        </div>
                    )}

                    <div className="w-full space-y-3 px-4">
                        <Button onClick={onClose} variant="outline" className="w-full h-11 rounded-xl font-medium border-2 hover:bg-muted/50">
                            Close
                        </Button>
                        <div className="text-xs text-muted-foreground text-center">
                            You can update your profile and re-apply in 30 days. <br/>
                            <Link href="/support/teacher-guidelines" className="text-primary hover:underline font-medium">Read our guidelines</Link>
                        </div>
                    </div>
                 </div>
                 <div className="h-1.5 w-full bg-destructive mt-2" />
            </DialogContent>
        </Dialog>
    );
}
