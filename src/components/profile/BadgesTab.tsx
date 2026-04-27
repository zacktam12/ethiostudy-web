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
  completedAt: string;
  certificateId: string;
  status: "verified";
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
                <Link href="/courses">Start Learning</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </section>
    </div>
  );
}
