import { Star } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from '@/components/ui/button';
import Link from "next/link";
import Image from "next/image";

export default function CoursePathways() {
  const categories = ["All Skills", "Technology & IT", "Business & Finance", "Engineering", "Healthcare", "Languages & Communication"];
  
  const courses = [
    {
      title: "Advanced Data Analysis for Business Professionals",
      instructor: "Dr. Abebe Kebede",
      rating: 4.8,
      students: 420,
      price: 500,
      discountPrice: 200,
      currency: "ETB",
      type: "Certified",
      image: "/course1.jpg", 
      color: "bg-course-tech/10"
    },
    {
      title: "Project Management Professional (PMP) Prep",
      instructor: "Tigist Haile",
      rating: 4.9,
      students: 1200,
      price: 450,
      discountPrice: 250,
      currency: "ETB",
      type: "Professional Dev",
      image: "/course2.jpg",
      color: "bg-course-business/10"
    },
    {
      title: "Foundational Python for Data Science (Amharic)",
      instructor: "Dawit M.",
      rating: 4.7,
      students: 950,
      price: 0,
      type: "Skill Building",
      image: "/course3.jpg",
      color: "bg-course-skill/10"
    },
    {
      title: "Business English for Global Communication",
      instructor: "Sara Tadesse",
      rating: 4.5,
      students: 2100,
      price: 300,
      discountPrice: 150,
      currency: "ETB",
      type: "Language Mastery",
      image: "/course4.jpg",
      color: "bg-course-lang/10" 
    }
  ];

  return (
    <div className="py-24 sm:py-32 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex justify-between items-end mb-8">
                <div>
                     <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Explore Professional Pathways</h2>
                </div>
                <a href="#" className="hidden sm:block text-sm font-semibold text-primary hover:text-primary/80">
                    View All Programs <span aria-hidden="true">&rarr;</span>
                </a>
            </div>

            <div className="flex flex-wrap gap-2 mb-10">
                {categories.map((cat, i) => (
                    <Button 
                        key={cat} 
                        variant={i === 0 ? "default" : "outline"}
                        className="rounded-full"
                        size="sm"
                    >
                        {cat}
                    </Button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {courses.map((course, i) => (
                    <Card key={i} className="overflow-hidden border shadow-sm hover:shadow-md transition-shadow">
                        <div className={`h-40 w-full relative ${course.color || "bg-muted"}`}>
                            <Image 
                                src={course.image} 
                                alt={course.title} 
                                fill 
                                className="object-cover" 
                            />
                             <div className="absolute top-3 right-3 z-10">
                                <Badge variant="secondary" className="bg-white/90 text-black shadow-sm font-normal text-xs">{course.type}</Badge>
                             </div>
                        </div>
                        <CardHeader className="p-4 pb-0">
                            <CardTitle className="text-lg font-bold line-clamp-2 leading-tight">
                                {course.title}
                            </CardTitle>
                            <p className="text-xs text-muted-foreground mt-2">By {course.instructor}</p>
                        </CardHeader>
                        <CardFooter className="p-4 flex items-center justify-between mt-auto">
                            <div className="flex items-center gap-1 text-sm text-yellow-500">
                                <Star className="h-4 w-4 fill-current" />
                                <span className="font-medium text-foreground">{course.rating}</span>
                                <span className="text-muted-foreground">({course.students})</span>
                            </div>
                            <div className="flex flex-col items-end">
                                <div className="text-primary font-bold">
                                    {course.price === 0 ? "Free" : `${course.currency || "ETB"} ${course.discountPrice ? course.discountPrice.toLocaleString() : course.price.toLocaleString()}`}
                                </div>
                                {course.discountPrice && course.discountPrice < course.price && (
                                    <div className="flex items-center gap-1">
                                        <span className="text-[10px] text-muted-foreground line-through opacity-70">
                                            {course.currency} {course.price.toLocaleString()}
                                        </span>
                                        <span className="text-[8px] font-bold text-destructive px-1 py-0.5 bg-destructive/10 rounded">
                                            {Math.round(((course.price - course.discountPrice) / course.price) * 100)}% off
                                        </span>
                                    </div>
                                )}
                            </div>
                        </CardFooter>
                    </Card>
                ))}
            </div>

             <div className="mt-10 flex justify-center">
                 <Button variant="outline" size="lg">Explore All Programs</Button>
            </div>
        </div>
    </div>
  )
}
