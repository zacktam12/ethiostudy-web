"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle, XCircle, Loader2, ArrowRight, BookOpen, RefreshCw } from "lucide-react";
import { useVerifyPayment } from "@/features/payments/hooks/useVerifyPayment";
import { toast } from "sonner";

// Loading fallback for Suspense
function PaymentLoadingFallback() {
  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
      <Card className="w-full max-w-md text-center">
        <CardContent className="pt-12 pb-12">
          <div className="flex flex-col items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center">
              <Loader2 className="h-10 w-10 text-blue-600 animate-spin" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Loading...</h2>
              <p className="text-muted-foreground">
                Please wait while we load your payment details.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [verificationAttempted, setVerificationAttempted] = useState(false);
  
  // Get transaction reference from URL query params
  const txRef = searchParams.get("tx_ref");

  const { data, isLoading, isError, error, refetch } = useVerifyPayment(txRef);

  // Show error toast on verification failure
  useEffect(() => {
    if (isError && error && !verificationAttempted) {
      toast.error(error.message || "Payment verification failed");
      setVerificationAttempted(true);
    }
  }, [isError, error, verificationAttempted]);

  // Loading state - Verifying payment
  if (isLoading) {
    return (
      <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center">
          <CardContent className="pt-12 pb-12">
            <div className="flex flex-col items-center gap-6">
              <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center">
                <Loader2 className="h-10 w-10 text-blue-600 animate-spin" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">Verifying Payment...</h2>
                <p className="text-muted-foreground">
                  Please wait while we confirm your payment with Chapa.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Error state - Missing transaction reference
  if (!txRef) {
    return (
      <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="pt-12 pb-12 text-center">
            <div className="flex flex-col items-center gap-6">
              <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center">
                <XCircle className="h-10 w-10 text-red-600" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">Invalid Request</h2>
                <p className="text-muted-foreground">
                  No transaction reference found. Please try enrolling in the course again.
                </p>
              </div>
              <Button asChild className="mt-4">
                <Link href="/courses">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Browse Courses
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Error state - Verification failed
  if (isError || !data?.success) {
    return (
      <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="pt-12 pb-12 text-center">
            <div className="flex flex-col items-center gap-6">
              <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center">
                <XCircle className="h-10 w-10 text-red-600" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">Payment Failed</h2>
                <p className="text-muted-foreground">
                  {error?.message || "We couldn&apos;t verify your payment. Please try again or contact support."}
                </p>
              </div>
              <div className="flex flex-col gap-3 w-full mt-4">
                <Button onClick={() => refetch()} variant="outline" className="w-full">
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Try Again
                </Button>
                <Button asChild variant="ghost" className="w-full">
                  <Link href="/courses">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Browse Courses
                  </Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const paymentData = data.data;

  // Payment failed status
  if (paymentData.status !== "SUCCESS") {
    return (
      <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-20 h-20 rounded-full bg-amber-100 flex items-center justify-center mb-4">
              <XCircle className="h-10 w-10 text-amber-600" />
            </div>
            <CardTitle className="text-2xl">Payment Not Completed</CardTitle>
            <CardDescription>
              Your payment status is: <span className="font-semibold">{paymentData.status}</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-muted-foreground">
              The payment was not successful. You can try enrolling again or contact support if you believe this is an error.
            </p>
            <div className="flex flex-col gap-3">
              <Button asChild>
                <Link href="/courses">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Browse Courses
                </Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="/my-learning">Go to My Learning</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Success state - Payment verified and enrollment active
  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-4">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          <CardTitle className="text-2xl">Payment Successful!</CardTitle>
          <CardDescription>
            Your enrollment is now active
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Payment Details */}
          <div className="bg-muted rounded-lg p-4 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Transaction ID</span>
              <span className="font-medium">{paymentData.transactionId}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Amount Paid</span>
              <span className="font-medium">{paymentData.amount} ETB</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Status</span>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                {paymentData.enrollmentStatus}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Verified At</span>
              <span className="font-medium">
                {new Date(paymentData.verifiedAt).toLocaleString()}
              </span>
            </div>
          </div>

          {/* Success Message */}
          <div className="text-center space-y-2">
            <p className="text-muted-foreground">
              Congratulations! You now have full access to the course content.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3">
            <Button asChild className="w-full">
              <Link href="/my-learning">
                Go to My Courses
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild className="w-full">
              <Link href="/courses">Browse More Courses</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Main export with Suspense wrapper
export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<PaymentLoadingFallback />}>
      <PaymentSuccessContent />
    </Suspense>
  );
}
