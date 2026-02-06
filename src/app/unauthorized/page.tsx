import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function UnauthorizedPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-red-600">403</h1>
        <h2 className="text-2xl font-semibold text-gray-900">Access Denied</h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          You do not have permission to view this page. Please contact your administrator if you believe this is an error.
        </p>
        <div className="pt-4">
            <Link href="/">
                <Button variant="default">Return Home</Button>
            </Link>
        </div>
      </div>
    </div>
  );
}
