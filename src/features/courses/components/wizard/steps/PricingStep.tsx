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
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { CreditCard, MessageSquare, BadgeCheck, DollarSign } from "lucide-react";

export function PricingStep() {
  const { control } = useFormContext();

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      
      {/* Pricing Card */}
      <div className="bg-card rounded-xl border border-border p-6 space-y-6">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <CreditCard className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground">Pricing & Currency</h3>
            <p className="text-sm text-muted-foreground">
              Set your course price and manage currency settings
            </p>
          </div>
        </div>

        <Separator />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={control}
            name="price"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-foreground flex items-center gap-1.5">
                    <DollarSign className="w-4 h-4 text-muted-foreground" />
                    Price
                </FormLabel>
                <FormControl>
                  <Input 
                    type="number" 
                    min="0" 
                    max="100000"
                    step="0.01" 
                    placeholder="0.00"
                    className="h-11 bg-background border-input border-gray-300 dark:border-gray-600 focus:border-primary focus:ring-primary"
                    {...field} 
                  />
                </FormControl>
                <FormDescription className="text-xs text-muted-foreground">
                  Set to 0 for free courses
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name="currency"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-foreground">Currency</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-11 bg-background border-input border-gray-300 dark:border-gray-600">
                      <SelectValue placeholder="Select currency" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="ETB">ETB (Ethiopian Birr)</SelectItem>
                    <SelectItem value="USD">USD (US Dollar)</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </div>

      {/* Engagement & Settings Card */}
      <div className="bg-card rounded-xl border border-border p-6 space-y-6">
        <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-course-skill/10 flex items-center justify-center flex-shrink-0">
                <MessageSquare className="w-5 h-5 text-course-skill" />
            </div>
            <div>
                <h3 className="text-base font-semibold text-foreground">Student Engagement</h3>
                <p className="text-sm text-muted-foreground">
                    Configure automated messages and visibility
                </p>
            </div>
        </div>

        <Separator />

        <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
                <FormField
                    control={control}
                    name="welcomeMessage"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel className="text-sm font-medium text-foreground">Welcome Message</FormLabel>
                        <FormControl>
                        <Textarea 
                            placeholder="Hi there! Welcome to the course. I'm excited to have you..." 
                            className="min-h-[120px] bg-background border-input border-gray-300 dark:border-gray-600 focus:border-primary focus:ring-primary resize-none p-4 text-sm"
                            {...field} 
                        />
                        </FormControl>
                        <FormDescription className="text-xs text-muted-foreground">
                            Sent automatically when a student enrolls
                        </FormDescription>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                
                <FormField
                    control={control}
                    name="congratulationsMessage"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel className="text-sm font-medium text-foreground">Completion Message</FormLabel>
                        <FormControl>
                        <Textarea 
                            placeholder="Congratulations on completing the course! Here is what you can do next..." 
                            className="min-h-[120px] bg-background border-input border-gray-300 dark:border-gray-600 focus:border-primary focus:ring-primary resize-none p-4 text-sm"
                            {...field} 
                        />
                        </FormControl>
                        <FormDescription className="text-xs text-muted-foreground">
                            Sent automatically upon course completion
                        </FormDescription>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </div>

            <Separator />

            <FormField
                control={control}
                name="isPublished"
                render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border border-border border-gray-300 dark:border-gray-600 p-4 bg-muted/20">
                    <div className="space-y-0.5">
                        <FormLabel className="text-base font-medium text-foreground flex items-center gap-2">
                            <BadgeCheck className="w-4 h-4 text-primary" />
                            Publish Course
                        </FormLabel>
                        <FormDescription className="text-sm text-muted-foreground">
                        Make this course public immediately after creation
                        </FormDescription>
                    </div>
                    <FormControl>
                        <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        />
                    </FormControl>
                    </FormItem>
                )}
            />
        </div>
      </div>
    </div>
  );
}
