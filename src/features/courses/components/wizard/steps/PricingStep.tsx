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
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CreditCard, DollarSign } from "lucide-react";

export function PricingStep() {
  const { control } = useFormContext();

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Premium Header Card */}
      <Card className="border-0 shadow-md bg-gradient-to-br from-primary/10 via-background to-background relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <DollarSign className="w-48 h-48" />
        </div>
        <CardHeader className="p-6 sm:p-8 pb-6">
          <CardTitle className="text-2xl sm:text-3xl font-bold flex items-center gap-3">
            <div className="p-2.5 bg-primary/20 rounded-xl">
              <CreditCard className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
            </div>
            Course Pricing Strategy
          </CardTitle>
          <CardDescription className="text-sm sm:text-base max-w-2xl mt-2 leading-relaxed">
            Determine the value of your course. Set a competitive base price and offer discounts to attract more students. Courses set to 0 ETB will be available for free.
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Editor Card */}
      <Card className="border border-border/50 shadow-sm overflow-hidden">
        <div className="bg-muted/30 px-6 py-4 border-b border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-semibold">Pricing Configuration</CardTitle>
            <CardDescription className="text-sm">
              All prices are processed in Ethiopian Birr (ETB).
            </CardDescription>
          </div>
          <Badge variant="outline" className="bg-background/50 backdrop-blur-sm border-primary/20 text-primary w-fit px-3 py-1 font-medium">
             Base Currency: ETB
          </Badge>
        </div>
        
        <CardContent className="p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <FormField
              control={control}
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-foreground flex items-center gap-1.5">
                      <DollarSign className="w-4 h-4 text-primary/70" />
                      Regular Price
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input 
                        type="number" 
                        min="0" 
                        max="100000"
                        step="0.01" 
                        placeholder="0.00"
                        className="h-12 pl-10 bg-background border-input border-gray-300 dark:border-gray-600 focus:border-primary focus:ring-primary text-lg transition-shadow"
                        {...field} 
                      />
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                        Br
                      </span>
                    </div>
                  </FormControl>
                  <FormDescription className="text-xs text-muted-foreground mt-2">
                    Set to 0 to make this course completely free.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="discountPrice"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-foreground flex items-center gap-1.5">
                      <DollarSign className="w-4 h-4 text-primary/70" />
                      Discount Price (Optional)
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input 
                        type="number" 
                        min="0" 
                        max="100000"
                        step="0.01" 
                        placeholder="0.00"
                        className="h-12 pl-10 bg-background border-input border-gray-300 dark:border-gray-600 focus:border-primary focus:ring-primary text-lg transition-shadow"
                        {...field} 
                      />
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                        Br
                      </span>
                    </div>
                  </FormControl>
                  <FormDescription className="text-xs text-muted-foreground mt-2">
                    Must be strictly less than the regular price.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
