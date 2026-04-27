"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Download,
  Share2,
  Medal,
  Trophy,
  Star,
  Award,
  Zap,
  FlaskConical,
  TrendingUp,
  Users,
  BookOpen,
  Target,
  Loader2,
} from "lucide-react";
import { api } from "@/lib/api";
import { toast } from "sonner";

interface BadgeItem {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  status: "earned" | "locked";
  color: string;
}

interface CertificateItem {
  id: string;
  courseName: string;
  completedAt: string;
  certificateId: string;
  status: "verified";
}

const MOCK_BADGES: BadgeItem[] = [
  {
    id: "1",
    name: "Quick Learner",
    description: "Finished first module within 24 hours",
    icon: <Zap className="h-8 w-8 text-yellow-500" />,
    status: "earned",
    color: "bg-yellow-50",
  },
  {
    id: "2",
    name: "Physics Whiz",
    description: "100% on Physics final assessment",
    icon: <FlaskConical className="h-8 w-8 text-amber-600" />,
    status: "earned",
    color: "bg-amber-50",
  },
  {
    id: "3",
    name: "Top 10%",
    description: "Overall cohort performance rank",
    icon: <TrendingUp className="h-8 w-8 text-green-500" />,
    status: "earned",
    color: "bg-green-50",
  },
  {
    id: "4",
    name: "Civic Leader",
    description: "Completed 'Governance' with honors",
    icon: <Users className="h-8 w-8 text-blue-500" />,
    status: "earned",
    color: "bg-blue-50",
  },
  {
    id: "5",
    name: "Master Grad",
    description: "Complete 10 courses to unlock",
    icon: <Trophy className="h-8 w-8 text-gray-300" />,
    status: "locked",
    color: "bg-gray-50",
  },
  {
    id: "6",
    name: "30 Day Streak",
    description: "Study for 30 consecutive days",
    icon: <Star className="h-8 w-8 text-gray-300" />,
    status: "locked",
    color: "bg-gray-50",
  },
];

const MOCK_CERTIFICATES: CertificateItem[] = [
  {
    id: "c1",
    courseName: "Introduction to Ethiopian Civics",
    completedAt: "Oct 24, 2023",
    certificateId: "ES-948271",
    status: "verified",
  },
  {
    id: "c2",
    courseName: "Governance in Ethiopia",
    completedAt: "Nov 12, 2023",
    certificateId: "ES-338102",
    status: "verified",
  },
];

export function BadgesTab() {
  const [certificates, setCertificates] = useState<CertificateItem[]>([]);
  const [loading, setLoading] = useState(true);

  const earnedBadges = MOCK_BADGES.filter((b) => b.status === "earned");
  const lockedBadges = MOCK_BADGES.filter((b) => b.status === "locked");

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        const response = await api.get("/certificates");
        if (response.data.success) {
          // Transform API response to CertificateItem
          const certs = response.data.data.map((c: any) => ({
            id: c.certificateId,
            courseName: c.courseName,
            completedAt: c.completionDate,
            certificateId: c.certificateId,
            status: "verified",
            url: c.certificateUrl,
          }));
          setCertificates(certs);
        }
      } catch (error) {
        console.error("Failed to fetch certificates:", error);
        toast.error("Could not load your certificates");
      } finally {
        setLoading(false);
      }
    };

    fetchCertificates();
  }, []);

  const handleDownload = (url: string, name: string) => {
    const apiUrl =
      process.env.NEXT_PUBLIC_API_URL?.replace("/api/v1", "") ||
      "http://localhost:3002";
    const fullUrl = `${apiUrl}${url}`;
    window.open(fullUrl, "_blank");
  };

  const handleShare = (certId: string) => {
    const verifyUrl = `${window.location.origin}/verify/certificate/${certId}`;
    navigator.clipboard.writeText(verifyUrl);
    toast.success("Verification link copied to clipboard!");
  };

  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">
          My Badges & Certificates Gallery
        </h1>
        <p className="text-muted-foreground text-lg">
          Track your learning milestones and share your achievements with the
          world.
        </p>
      </div>

      {/* Certificates Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Award className="h-5 w-5 text-yellow-500 fill-yellow-500" />
            Certificates
          </h2>
          <span className="text-sm font-medium text-muted-foreground">
            {loading ? "..." : certificates.length} Completed Courses
          </span>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : certificates.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {certificates.map((cert: any) => (
              <Card
                key={cert.id}
                className="overflow-hidden bg-card hover:shadow-lg transition-all duration-300 border-none shadow-sm ring-1 ring-border/50"
              >
                <div className="flex flex-col sm:flex-row h-full">
                  {/* Certificate Preview (Left Side) */}
                  <div className="sm:w-[200px] bg-[#fdfbf7] p-6 flex items-center justify-center border-r border-border/50 shrink-0">
                    <div className="relative w-full aspect-[4/3] bg-white shadow-sm border p-3 flex flex-col items-center justify-center text-center">
                      <div className="w-full border-b border-gray-200 pb-1 mb-1">
                        <div className="text-[6px] uppercase tracking-widest text-gray-500 font-serif">
                          Certificate
                        </div>
                      </div>
                      <div className="text-[8px] font-serif italic text-gray-600 mb-1">
                        Presented to User
                      </div>
                      <div className="text-[4px] text-gray-400">
                        For completing
                      </div>
                      <div className="text-[5px] font-bold uppercase my-1 leading-tight">
                        {cert.courseName.slice(0, 30)}...
                      </div>
                      <div className="mt-auto pt-2 w-full flex justify-between items-end">
                        <div className="h-3 w-3 rounded-full border border-gray-300 flex items-center justify-center">
                          <div className="h-1 w-1 bg-gray-300 rounded-full"></div>
                        </div>
                        <div className="h-0.5 w-8 bg-gray-300"></div>
                      </div>
                    </div>
                  </div>

                  {/* Content (Right Side) */}
                  <CardContent className="flex-1 p-6 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold mb-2 leading-tight">
                        {cert.courseName}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Completed:{" "}
                        {new Date(cert.completedAt).toLocaleDateString()}
                      </p>

                      <div className="flex items-center gap-3 mb-6">
                        <Badge
                          variant="secondary"
                          className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-emerald-200 uppercase text-xs tracking-wider font-bold px-2 py-0.5"
                        >
                          Verified
                        </Badge>
                        <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-mono">
                          ID:{" "}
                          {cert.certificateId.split("_")[1]?.slice(0, 8) ||
                            cert.certificateId}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 gap-2 h-9 text-xs font-semibold"
                        onClick={() =>
                          handleDownload(cert.url, cert.courseName)
                        }
                      >
                        <Download className="h-3.5 w-3.5" />
                        PDF
                      </Button>
                      <Button
                        size="sm"
                        className="flex-1 gap-2 h-9 bg-[#0077b5] hover:bg-[#006097] text-white text-xs font-semibold"
                        onClick={() => handleShare(cert.certificateId)}
                      >
                        <Share2 className="h-3.5 w-3.5" />
                        Share
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="border-dashed border-2 py-12">
            <CardContent className="flex flex-col items-center text-center">
              <Award className="h-12 w-12 text-muted-foreground mb-4 opacity-20" />
              <h3 className="text-lg font-semibold mb-2">
                No Certificates Yet
              </h3>
              <p className="text-muted-foreground max-w-xs">
                Complete a course to earn your first verified certificate of
                completion.
              </p>
              <Button asChild className="mt-6" variant="outline">
                <a href="/courses">Start Learning</a>
              </Button>
            </CardContent>
          </Card>
        )}
      </section>

      {/* Achievement Badges Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Medal className="h-5 w-5 text-yellow-500 fill-yellow-500" />
            Achievement Badges
          </h2>
          <div className="flex items-center gap-4 text-sm font-medium">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-yellow-500"></span>
              {earnedBadges.length} Earned
            </span>
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-slate-300"></span>
              {lockedBadges.length} Locked
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {MOCK_BADGES.map((badge) => {
            const isLocked = badge.status === "locked";
            return (
              <div
                key={badge.id}
                className={`group flex flex-col items-center text-center p-4 rounded-xl transition-all duration-300 ${
                  isLocked
                    ? "opacity-50 grayscale"
                    : "hover:bg-muted/50 cursor-default"
                }`}
              >
                <div
                  className={`relative mb-3 transition-transform duration-300 group-hover:scale-110 ${isLocked ? "" : "drop-shadow-sm"}`}
                >
                  <div
                    className={`h-16 w-16 rounded-full flex items-center justify-center ${badge.color} ${isLocked ? "bg-muted" : "ring-2 ring-background shadow-md"}`}
                  >
                    {badge.icon}
                  </div>
                  {!isLocked && (
                    <div className="absolute -bottom-1 -right-1 bg-yellow-400 text-[8px] font-bold px-1.5 py-px rounded-full border-2 border-background shadow-sm text-yellow-900">
                      EARNED
                    </div>
                  )}
                </div>

                <h3 className="font-bold text-sm mb-1 group-hover:text-primary transition-colors">
                  {badge.name}
                </h3>

                <p className="text-[10px] text-muted-foreground leading-tight max-w-[120px]">
                  {badge.description}
                </p>
              </div>
            );
          })}
        </div>
        <div className="p-8 rounded-2xl bg-gradient-to-r from-primary/5 to-primary/10 border border-primary/20 mt-20">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold mb-2">Continue Your Journey</h3>
              <p className="text-muted-foreground">
                Unlock more achievements as you learn
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild className="gap-2">
                <a href="/courses">
                  <Target className="h-4 w-4" />
                  Browse Courses
                </a>
              </Button>
              <Button variant="outline" asChild className="gap-2">
                <a href="/my-learning">
                  <BookOpen className="h-4 w-4" />
                  My Learning
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
