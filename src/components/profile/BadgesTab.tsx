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
import Link from "next/link";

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
  studentName: string;
  completedAt: string;
  certificateId: string;
  status: "verified";
  url: string;
}

export function BadgesTab() {
  const [certificates, setCertificates] = useState<CertificateItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        const response = await api.get("/certificates");
        if (response.data.success) {
          // Transform API response to CertificateItem
          const certs = response.data.data.map((c: any) => ({
            id: c.certificateId,
            courseName: c.courseName,
            studentName: c.studentName,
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
    if (!url) return;

    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL?.replace("/api/v1", "") ||
      "http://localhost:3002";

    let fullUrl = url.trim();

    // Fix malformed URLs like "http//..."
    if (fullUrl.startsWith("http//")) {
      fullUrl = fullUrl.replace("http//", "http://");
    }

    // If it's NOT absolute, prepend base URL
    if (!/^https?:\/\//i.test(fullUrl)) {
      fullUrl = `${baseUrl}${fullUrl}`;
    }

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
                  <div className="sm:w-[260px] bg-[#fdfbf7] p-4 flex items-center justify-center border-r border-border/50 shrink-0">
                    <div className="relative w-full aspect-[1.414/1] bg-white shadow-sm border p-3 flex flex-col items-center justify-center text-center overflow-hidden">
                      {/* Decorative Borders */}
                      <div className="absolute inset-1 border-[0.5px] border-gray-800 opacity-20"></div>
                      <div className="absolute inset-1.5 border-[0.5px] border-[#c41e3a] opacity-30"></div>

                      <div className="text-[7px] font-bold uppercase tracking-[0.2em] text-gray-800 mb-0.5">
                        Certificate
                      </div>
                      <div className="text-[4px] uppercase tracking-widest text-gray-500 mb-2">
                        of Completion
                      </div>

                      <div className="text-[4px] italic text-gray-400 mb-1">
                        Presented to
                      </div>
                      <div className="text-[10px] font-serif italic text-[#c41e3a] mb-1 leading-none">
                        {cert.studentName}
                      </div>

                      <div className="w-12 border-b border-gray-100 my-1"></div>

                      <div className="text-[3px] uppercase text-gray-400 mb-0.5">
                        For completing
                      </div>
                      <div className="text-[6px] font-bold uppercase text-gray-800 line-clamp-1 px-2">
                        {cert.courseName}
                      </div>

                      <div className="mt-auto w-full flex flex-col items-center pb-1">
                        <div className="text-[3px] text-gray-300 uppercase mb-0.5 tracking-tighter">
                          Official Signature
                        </div>
                        {/* Compact SVG Scribble */}
                        <svg className="w-8 h-3 mb-0.5 text-[#003366] opacity-80" viewBox="0 0 100 40" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                          <path d="M10 25C15 5 25 5 30 20C35 35 45 10 55 15C65 20 70 35 90 25" />
                          <path d="M5 32C35 28 65 35 95 30" />
                        </svg>
                        <div className="w-16 border-b-[0.5px] border-gray-300 mb-0.5"></div>
                        <div className="text-[3px] text-gray-400 uppercase tracking-tighter">
                          Authorized Certification Board
                        </div>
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
                <Link href="/courses">Start Learning</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </section>
    </div>
  );
}
