import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface DashboardCardProps {
  title: string;
  description?: string;
  imageSrc?: string;
  footer?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

export function DashboardCard({ 
  title, 
  description, 
  imageSrc, 
  footer, 
  className, 
  children 
}: DashboardCardProps) {
  return (
    <Card className={cn("overflow-hidden", className)}>
      {imageSrc && (
        <div className="relative h-48 w-full">
          <Image 
            src={imageSrc} 
            alt={title} 
            fill 
            className="object-cover"
          />
        </div>
      )}
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
      {footer && <CardFooter>{footer}</CardFooter>}
    </Card>
  );
}
