import { BookOpen, PlayCircle, FileText, HelpCircle, Download, CheckCircle2 } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Section } from "@/features/courses/types";
import { Badge } from "@/components/ui/badge";
import { getFileUrl } from "@/lib/utils";

interface CurriculumAccordionProps {
  modules: Section[];
  onPlayLesson?: (videoUrl: string, lessonId: string) => void;
  activeLessonId?: string | null;
}

export default function CurriculumAccordion({ modules, onPlayLesson, activeLessonId }: CurriculumAccordionProps) {
  return (
    <div className="space-y-4">
      <Accordion type="single" collapsible className="w-full space-y-3 border-none">
        {modules.map((module) => (
          <AccordionItem key={module.id} value={module.id} className="bg-muted/30 rounded-2xl border border-border px-4 md:px-6 overflow-hidden shadow-sm">
             <AccordionTrigger className="hover:no-underline py-4 md:py-6 group">
                <div className="flex items-center gap-3 md:gap-4 text-left">
                   <div className="w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-2xl bg-card border border-border flex items-center justify-center text-muted-foreground group-data-[state=open]:bg-primary/10 group-data-[state=open]:text-primary transition-all duration-300 shrink-0 shadow-sm">
                      <BookOpen className="h-4 w-4 md:h-6 md:w-6" />
                   </div>
                   <div className="min-w-0">
                      <h3 className="text-xs md:text-sm font-black text-foreground leading-tight tracking-tight truncate">{module.title}</h3>
                      <p className="text-[9px] md:text-[10px] text-muted-foreground uppercase font-black mt-1 tracking-[0.15em] opacity-70">
                        {module.lessons?.length || 0} Lessons • {module.duration || '0m'}
                      </p>
                   </div>
                </div>
             </AccordionTrigger>
             <AccordionContent className="pb-6 space-y-3">
                {module.lessons?.map((lesson) => (
                   <div key={lesson.id} className="space-y-2">
                     <div 
                       className={`flex items-center justify-between p-3 md:p-4 rounded-2xl border transition-all duration-300 cursor-pointer group/lesson ${
                         activeLessonId === lesson.id 
                           ? "bg-primary/5 border-primary/30 shadow-md ring-1 ring-primary/20" 
                           : "bg-card border-border/50 hover:border-primary/30 hover:bg-muted/30"
                       }`}
                       onClick={() => {
                         if (onPlayLesson) {
                           onPlayLesson(lesson.videoUrl || "", lesson.id);
                         }
                       }}
                     >
                        <div className="flex items-center gap-3 md:gap-4 min-w-0">
                           <div className={`p-2 rounded-xl transition-all duration-300 shrink-0 shadow-sm ${
                             activeLessonId === lesson.id ? "bg-primary text-primary-foreground scale-110" : "bg-muted text-muted-foreground group-hover/lesson:bg-primary/10 group-hover/lesson:text-primary"
                           }`}>
                             {lesson.videoUrl ? <PlayCircle className="h-4 w-4 md:h-5 md:w-5" /> : <FileText className="h-4 w-4 md:h-5 md:w-5" />}
                           </div>
                           <div className="flex flex-col min-w-0 gap-0.5">
                             <span className={`text-xs md:text-sm font-black transition-colors truncate ${
                               activeLessonId === lesson.id ? "text-primary" : "text-foreground/80 group-hover/lesson:text-foreground"
                             }`}>
                                {lesson.title}
                             </span>
                             {lesson.description && !lesson.videoUrl && (
                               <span className="text-[9px] md:text-[10px] text-muted-foreground font-bold uppercase tracking-widest opacity-60">Article Material</span>
                             )}
                           </div>
                        </div>
                        <div className="flex items-center gap-2 md:gap-4 shrink-0">
                           {lesson.resources && lesson.resources.length > 0 && (
                             <Badge variant="outline" className="bg-blue-500/10 text-blue-600 border-blue-500/20 text-[8px] md:text-[9px] font-black px-1.5 md:px-2 h-5 md:h-6 gap-1">
                               <Download className="h-2.5 w-2.5 md:h-3 md:w-3" />
                               <span className="hidden sm:inline">{lesson.resources.length}</span>
                             </Badge>
                           )}
                           {lesson.isPreview && (
                              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-[8px] md:text-[9px] font-black tracking-widest px-1.5 md:px-2 h-5 md:h-6">FREE</Badge>
                           )}
                           <span className="text-[10px] md:text-[11px] font-black text-muted-foreground/40 tabular-nums">{lesson.duration}m</span>
                        </div>
                     </div>

                    {/* Lesson Resources if Active */}
                    {activeLessonId === lesson.id && lesson.resources && lesson.resources.length > 0 && (
                      <div className="ml-14 p-4 bg-primary/5 rounded-2xl border border-primary/10 space-y-3 mb-4 animate-in slide-in-from-top-2 duration-300">
                        <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] flex items-center gap-2 mb-2">
                          <Download className="h-3.5 w-3.5" />
                          Resources for this lesson
                        </p>
                        <div className="grid grid-cols-1 gap-2">
                          {lesson.resources.map((res) => (
                            <a 
                              key={res.id} 
                              href={getFileUrl(res.fileUrl || res.url || "")} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="text-xs text-foreground/70 hover:text-primary hover:underline flex items-center gap-3 group/res p-2 rounded-lg hover:bg-white/50 dark:hover:bg-black/20 transition-all"
                            >
                               <div className="p-1.5 rounded-lg bg-card border border-border/50 shadow-sm group-hover/res:border-primary/30 transition-colors">
                                 <Download className="h-3.5 w-3.5 text-muted-foreground group-hover/res:text-primary" />
                               </div>
                               <span className="truncate font-bold">{res.title}</span>
                               <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest ml-auto opacity-50">{res.fileType || res.type || 'file'}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                {module.quiz && (
                  <div className="flex flex-col gap-2 pt-2">
                    <div className="flex items-center justify-between p-4 rounded-2xl border bg-gradient-to-r from-primary/10 to-transparent border-primary/20 group/quiz cursor-pointer hover:shadow-md transition-all duration-300">
                       <div className="flex items-center gap-4">
                          <div className="p-2 rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                             <HelpCircle className="h-5 w-5" />
                          </div>
                          <div>
                             <span className="text-sm font-black text-foreground block tracking-tight">
                                {module.quiz.title}
                             </span>
                             <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest opacity-70">
                                {module.quiz.questions.length} Questions • {module.quiz.passScore}% pass
                             </span>
                          </div>
                       </div>
                       <Badge className="bg-primary text-primary-foreground border-none text-[10px] font-black px-3 py-1 shadow-sm">QUIZ</Badge>
                    </div>
                    
                    {/* Simplified Quiz Questions Review for Moderators */}
                    <div className="ml-14 space-y-4 p-5 bg-card/50 rounded-2xl border border-border/50 shadow-inner">
                       <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-2 flex items-center gap-2.5">
                          <HelpCircle className="h-3.5 w-3.5" />
                          Moderator Quiz Preview
                       </p>
                       <div className="space-y-4">
                          {module.quiz.questions.slice(0, 3).map((q, i) => (
                             <div key={q.id} className="space-y-3 pb-4 border-b border-border/50 last:border-0 last:pb-0">
                                <p className="text-xs font-black text-foreground flex gap-2">
                                   <span className="text-primary opacity-50">{i+1}.</span>
                                   {q.question}
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  {q.choices.map(choice => (
                                    <div key={choice.id} className={`text-[10px] p-2 rounded-xl border transition-all ${choice.isCorrect ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-400 font-black shadow-sm ring-1 ring-emerald-500/20' : 'bg-muted/30 border-border/50 text-muted-foreground font-medium'}`}>
                                      <div className="flex items-center gap-2">
                                         <div className={`w-1.5 h-1.5 rounded-full ${choice.isCorrect ? 'bg-emerald-500' : 'bg-muted-foreground/30'}`} />
                                         {choice.text}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                             </div>
                          ))}
                          {module.quiz.questions.length > 3 && (
                            <p className="text-[10px] text-center text-muted-foreground italic font-medium pt-1">
                              + {module.quiz.questions.length - 3} more questions in this quiz
                            </p>
                          )}
                       </div>
                    </div>
                  </div>
                )}
             </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
