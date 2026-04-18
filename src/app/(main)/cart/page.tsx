"use client";

import { useCart } from "@/features/cart/hooks/useCart";
import { useRemoveFromCart } from "@/features/cart/hooks/useRemoveFromCart";
import { useClearCart } from "@/features/cart/hooks/useClearCart";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { 
  Star,
  Tag,
  Heart,
  ShoppingBag,
  Loader2,
  Trash2,
  ArrowRight,
  ArrowLeft
} from "lucide-react";
import Link from "next/link";
import { CourseImage } from "@/components/ui/course-image";
import { PaymentService } from "@/services/payment.service";
import { useState } from "react";
import { toast } from "sonner";
import { AuthGuard } from "@/features/auth/components/AuthGuard";
import { useWishlist } from "@/features/wishlist/hooks/useWishlist";
import { Badge } from "@/components/ui/badge";
import { useCourse } from "@/features/courses/hooks/useCourse";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function CartPage() {
  return (
    <AuthGuard>
      <CartContent />
    </AuthGuard>
  );
}

function CartContent() {
  const { 
    cartItems, 
    cartCount, 
    isLoading, 
    totalPrice, 
    totalOriginalPrice, 
    savings 
  } = useCart();
  const clearCartMutation = useClearCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = async () => {
    try {
      setIsCheckingOut(true);
      const response = await PaymentService.checkoutCart();
      if (response.success && response.data.paymentUrl) {
        window.location.href = response.data.paymentUrl;
      } else {
        toast.error("Failed to initialize checkout. Please try again.");
      }
    } catch (error: any) {
      toast.error(error.message || "An unexpected error occurred during checkout.");
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (isLoading && cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 flex flex-col items-center justify-center min-h-[50vh]">
        <Loader2 className="h-10 w-10 animate-spin text-primary mb-4" />
        <p className="text-muted-foreground font-medium">Loading your shopping cart...</p>
      </div>
    );
  }

  if (cartCount === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="h-24 w-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="h-12 w-12 text-muted-foreground" />
        </div>
        <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          Start your learning journey by browsing our high-quality courses.
        </p>
        <Button asChild size="lg" className="rounded-full px-8 underline-none">
          <Link href="/courses">Explore Courses</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 max-w-7xl">
      <div className="mb-6">
        <Button variant="ghost" size="sm" asChild className="gap-2 -ml-2 text-muted-foreground hover:text-foreground transition-colors">
          <Link href="/courses">
            <ArrowLeft className="h-4 w-4" />
            Back to Courses
          </Link>
        </Button>
      </div>

      <div className="flex flex-col lg:flex-row justify-between items-start gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-1 tracking-tight">Shopping Cart</h1>
          <p className="text-muted-foreground">{cartCount} {cartCount === 1 ? 'course' : 'courses'} in cart</p>
        </div>
        
        {cartCount > 0 && (
          <AlertDialog>
            <AlertDialogTrigger asChild>
               <Button 
                variant="ghost" 
                size="sm" 
                className="text-muted-foreground hover:text-destructive group h-8 mt-2"
                disabled={clearCartMutation.isPending}
              >
                <Trash2 className="h-3.5 w-3.5 mr-2 opacity-70 group-hover:opacity-100" />
                {clearCartMutation.isPending ? "Clearing..." : "Clear Cart"}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Clear your entire cart?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will remove all courses from your shopping cart. This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction 
                  onClick={() => clearCartMutation.mutate()}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90 transition-colors"
                >
                  Clear Cart
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Cart Items List */}
        <div className="lg:col-span-3 space-y-4 max-h-min mb-8">
          {cartItems.map((item) => (
            <div key={item.cartItemId} className="bg-card rounded-2xl p-2 border border-border/50 shadow-sm">
                <CartItemRow item={item} />
            </div>
          ))}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-6">
            <div className="border border-border/50 rounded-3xl p-6 bg-card shadow-xl">
              
              <h2 className="text-sm font-extrabold text-foreground uppercase tracking-widest mb-6 border-b pb-4">
                Order Summary
              </h2>

              <div className="space-y-4">
                
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Original price</span>
                  <span className="font-medium text-foreground">
                    {totalOriginalPrice.toLocaleString()} ETB
                  </span>
                </div>

                {savings > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Discount</span>
                    <span className="font-medium text-red-500">
                      - {savings.toLocaleString()} ETB
                    </span>
                  </div>
                )}

                <Separator className="my-2" />

                <div className="flex justify-between items-center py-2">
                  <span className="text-lg font-bold">Total</span>
                  <span className="text-2xl font-extrabold tracking-tight text-foreground">
                    {totalPrice.toLocaleString()} ETB
                  </span>
                </div>

                {savings > 0 && (
                  <div className="bg-rose-500/10 text-rose-600 px-3 py-2 rounded-xl text-xs font-extrabold tracking-wide text-center">
                    You saved {savings.toLocaleString()} ETB ({Math.round((savings / totalOriginalPrice) * 100)}%)
                  </div>
                )}
              </div>

              <Button
                className="w-full rounded-full h-14 text-lg font-bold mt-8 shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98]"
                onClick={handleCheckout}
                disabled={isCheckingOut}
              >
                {isCheckingOut ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Processing...
                  </div>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    Proceed to Checkout
                    <ArrowRight className="h-5 w-5 font-bold" />
                  </span>
                )}
              </Button>

              <p className="text-[10px] text-muted-foreground text-center mt-4 italic">
                You won’t be charged yet
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}


function CartItemRow({ item }: { item: any }) {
  const removeFromCartMutation = useRemoveFromCart();
  const { addToWishlist } = useWishlist();
  const { data: courseData } = useCourse(item.courseId);
  const course = (courseData || {}) as any;

  const handleMoveToWishlist = () => {
    // We map the cart item to the WishlistItem structure
    addToWishlist({
      id: item.courseId,
      slug: item.slug,
      title: item.title,
      instructor: item.teacherName,
      thumbnailUrl: item.thumbnailUrl,
      price: item.price,
      discountPrice: item.originalPrice > item.price ? item.price : null,
      rating: course.totalRating || 0,
      students: course.totalEnrollments || 0,
    } as any);
    
    // Remove from cart
    removeFromCartMutation.mutate(item.courseId);
  };

  return (
    <div className="group p-3 transition-colors hover:bg-muted/10 rounded-xl">
      <div className="flex flex-col md:flex-row gap-6 items-start">
        <Link 
          href={`/courses/${item.slug}`}
          className="relative w-full md:w-48 aspect-video rounded-xl overflow-hidden shrink-0 border border-border/50 shadow-sm transition-transform hover:scale-[1.02]"
        >
          <CourseImage
            src={item.thumbnailUrl}
            alt={item.title}
            fill
            className="object-cover"
          />
        </Link>

        <div className="flex-1 min-w-0">
          <Link 
            href={`/courses/${item.slug}`}
            className="text-lg font-bold hover:text-primary transition-colors line-clamp-2 leading-tight mb-1"
          >
            {item.title}
          </Link>
          
          <p className="text-sm text-muted-foreground mb-1 block">
            By <span className="text-foreground/80">{item.teacherName}</span>
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-2">
            {course.totalRating > 4.5 && (
               <Badge variant="secondary" className="bg-yellow-400 text-yellow-950 hover:bg-yellow-500 border-none rounded-full text-[10px] font-extrabold uppercase py-0.5 tracking-widest pointer-events-none">
                  Bestseller
               </Badge>
            )}
            
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-bold text-orange-600 dark:text-orange-400">{course.totalRating || "0.0"}</span>
              <div className="flex items-center text-orange-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-3 w-3 ${i < Math.floor(course.totalRating || 0) ? 'fill-current' : ''}`} />
                ))}
              </div>
              <span className="text-xs text-muted-foreground">({(course.totalEnrollments || 0).toLocaleString()} students)</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs text-muted-foreground font-medium mb-4">
            <span>{course.totalDuration || "Loading hours..."}</span>
            <span className="text-border">•</span>
            <span>{course.totalLessons || "0"} lectures</span>
            <span className="text-border">•</span>
            <span>{course.educationalLevel || "All Levels"}</span>
            {/* {item.price > 0 && (
              <>
                 <span className="text-border">•</span>
                 <Badge variant="outline" className="text-[9px] font-extrabold rounded-none border-primary/30 text-primary uppercase py-0 group-hover:bg-primary/5 transition-colors">
                    Premium
                 </Badge>
              </>
            )} */}
          </div>
        </div>

        <div className="flex flex-col gap-2 shrink-0 md:text-right md:ml-auto">
          <button 
            onClick={() => removeFromCartMutation.mutate(item.courseId)}
            className="text-sm font-medium text-primary/70 hover:text-primary underline underline-offset-4 decoration-primary/30 hover:decoration-primary transition-all text-left md:text-right"
          >
            Remove
          </button>
          <button 
             onClick={handleMoveToWishlist}
             className="text-sm font-medium text-primary/70 hover:text-primary underline underline-offset-4 decoration-primary/30 hover:decoration-primary transition-all text-left md:text-right"
          >
            Move to Wishlist
          </button>
        </div>

        <div className="shrink-0 text-right md:min-w-[120px] pt-1">
          <div className="flex items-start justify-end gap-1.5 mb-1">
            <span className="text-xl font-bold text-foreground tracking-tight">{item.price.toLocaleString()} ETB</span>
            <Tag className="h-4 w-4 text-primary fill-primary/10 mt-1" />
          </div>
          {item.originalPrice > item.price && (
            <span className="text-base text-red-500 line-through opacity-70">
              ETB {item.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
