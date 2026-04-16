"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCategories } from "@/features/categories/hooks/useCategories";
import { ChevronDown, BookOpen, Code, BarChart3, Palette, Camera, Music, Briefcase, Languages, Heart, Cpu, LineChart } from "lucide-react";

const FEATURED_TOPICS: Record<string, string[]> = {
  "programming": ["Python", "JavaScript", "React", "Node.js", "Full Stack"],
  "business": ["Marketing", "Entrepreneurship", "Finance", "Leadership", "Sales"],
  "design": ["UI/UX", "Graphic Design", "Photoshop", "Illustrator", "Figma"],
  "data-science": ["Machine Learning", "Data Analysis", "SQL", "Python", "Statistics"],
};

const LEARNING_PATHS = [
  {
    title: "Full-Stack Developer",
    courses: "12 Courses",
    level: "Beginner to Advanced",
    color: "from-blue-500 to-cyan-400",
    icon: <Code className="h-6 w-6" />,
  },
  {
    title: "Data Scientist",
    courses: "8 Courses",
    level: "Intermediate",
    color: "from-purple-500 to-pink-400",
    icon: <BarChart3 className="h-6 w-6" />,
  },
  {
    title: "Digital Marketer",
    courses: "6 Courses",
    level: "Beginner",
    color: "from-orange-500 to-red-400",
    icon: <LineChart className="h-6 w-6" />,
  },
  {
    title: "UI/UX Designer",
    courses: "10 Courses",
    level: "All Levels",
    color: "from-green-500 to-emerald-400",
    icon: <Palette className="h-6 w-6" />,
  },
];

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  "programming": <Code className="h-5 w-5" />,
  "development": <Code className="h-5 w-5" />,
  "business": <Briefcase className="h-5 w-5" />,
  "design": <Palette className="h-5 w-5" />,
  "photography": <Camera className="h-5 w-5" />,
  "music": <Music className="h-5 w-5" />,
  "health": <Heart className="h-5 w-5" />,
  "technology": <Cpu className="h-5 w-5" />,
  "languages": <Languages className="h-5 w-5" />,
  "data": <BarChart3 className="h-5 w-5" />,
  "marketing": <LineChart className="h-5 w-5" />,
};

export function ExploreDropdown() {
  const router = useRouter();
  const { data: categories } = useCategories();
  const [isOpen, setIsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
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

  const getCategoryIcon = (slug: string, name: string) => {
    const lowerSlug = slug.toLowerCase();
    const lowerName = name.toLowerCase();
    
    for (const [key, icon] of Object.entries(CATEGORY_ICONS)) {
      if (lowerSlug.includes(key) || lowerName.includes(key)) {
        return icon;
      }
    }
    return <BookOpen className="h-5 w-5" />;
  };

  const getFeaturedTopics = (slug: string) => {
    for (const [key, topics] of Object.entries(FEATURED_TOPICS)) {
      if (slug.toLowerCase().includes(key)) {
        return topics;
      }
    }
    return ["Beginner", "Intermediate", "Advanced", "Popular", "New"];
  };

  return (
    <div ref={wrapperRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={() => setIsOpen(true)}
        className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
      >
        Explore
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div 
          className="absolute top-full left-0 mt-1 w-[600px] bg-popover text-popover-foreground rounded-lg border shadow-xl z-50 overflow-hidden"
          onMouseLeave={() => setIsOpen(false)}
        >
          <div className="flex">
            {/* Left Sidebar - Categories */}
            <div className="w-64 bg-muted/30 border-r">
              <div className="p-4">
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                  Categories
                </h3>
                <div className="space-y-1">
                  {categories?.slice(0, 8).map((cat) => (
                    <button
                      key={cat.id}
                      onMouseEnter={() => setActiveCategory(cat.slug)}
                      onClick={() => {
                        router.push(`/courses?category=${cat.slug}`);
                        setIsOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors text-left ${
                        activeCategory === cat.slug
                          ? "bg-primary/10 text-primary font-medium"
                          : "hover:bg-muted"
                      }`}
                    >
                      <span className={activeCategory === cat.slug ? "text-primary" : "text-muted-foreground"}>
                        {getCategoryIcon(cat.slug, cat.name)}
                      </span>
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="p-4 border-t">
                <button
                  onClick={() => {
                    router.push("/courses");
                    setIsOpen(false);
                  }}
                  className="w-full text-left text-sm text-primary hover:underline font-medium"
                >
                  View All Categories →
                </button>
              </div>
            </div>

            {/* Right Content - Featured Topics & Learning Paths */}
            <div className="flex-1 p-6">
              {activeCategory ? (
                <div>
                  <h3 className="text-lg font-semibold mb-4">
                    Popular in {categories?.find(c => c.slug === activeCategory)?.name}
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {getFeaturedTopics(activeCategory).map((topic) => (
                      <button
                        key={topic}
                        onClick={() => {
                          router.push(`/courses?category=${activeCategory}&search=${topic}`);
                          setIsOpen(false);
                        }}
                        className="text-left px-4 py-3 rounded-lg border hover:border-primary hover:bg-primary/5 transition-all text-sm"
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                  
                  <div className="mt-6">
                    <h4 className="text-sm font-semibold text-muted-foreground mb-3">Related Career Paths</h4>
                    <div className="flex flex-wrap gap-2">
                      {LEARNING_PATHS.slice(0, 2).map((path) => (
                        <button
                          key={path.title}
                          onClick={() => {
                            router.push(`/courses?search=${path.title}`);
                            setIsOpen(false);
                          }}
                          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors text-sm"
                        >
                          <span className={`w-8 h-8 rounded-lg bg-gradient-to-br ${path.color} flex items-center justify-center text-white`}>
                            {path.icon}
                          </span>
                          <span className="font-medium">{path.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <h3 className="text-lg font-semibold mb-4">Career Learning Paths</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {LEARNING_PATHS.map((path) => (
                      <button
                        key={path.title}
                        onClick={() => {
                          router.push(`/courses?search=${path.title}`);
                          setIsOpen(false);
                        }}
                        className="text-left p-4 rounded-xl border hover:border-primary hover:shadow-md transition-all group"
                      >
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${path.color} flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform`}>
                          {path.icon}
                        </div>
                        <h4 className="font-semibold text-sm mb-1">{path.title}</h4>
                        <p className="text-xs text-muted-foreground">{path.courses} • {path.level}</p>
                      </button>
                    ))}
                  </div>
                  
                  <div className="mt-6 p-4 bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl border border-primary/20">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                        <BookOpen className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-primary mb-1">Not sure where to start?</h4>
                        <p className="text-sm text-muted-foreground mb-3">
                          Take our quick assessment to find the perfect learning path for your goals.
                        </p>
                        <button
                          onClick={() => {
                            router.push("/courses");
                            setIsOpen(false);
                          }}
                          className="text-sm font-medium text-primary hover:underline"
                        >
                          Browse All Courses →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
