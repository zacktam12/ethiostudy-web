"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, Award, Calendar, User, BookOpen, Download } from "lucide-react";
import Link from "next/link";

interface CertificateData {
  certificateId: string;
  studentName: string;
  courseName: string;
  completionDate: string;
  certificateUrl: string;
}

export default function CertificateVerificationPage() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<CertificateData | null>(null);

  useEffect(() => {
    const verify = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002/api/v1'}/certificates/${id}/verify`);
        if (!response.ok) {
          throw new Error("Certificate not found or invalid");
        }
        const result = await response.json();
        setData(result.data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) verify();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-12 w-12 bg-primary/20 rounded-full mb-4"></div>
          <div className="h-4 w-48 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <Link href="/">
            <h1 className="text-3xl font-bold text-primary">Ethio Study</h1>
          </Link>
          <p className="mt-2 text-gray-600">Official Certificate Verification</p>
        </div>

        {error ? (
          <Card className="border-red-100 bg-red-50">
            <CardContent className="pt-6 text-center">
              <XCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-red-700 mb-2">Verification Failed</h2>
              <p className="text-red-600 mb-6">{error}</p>
              <Button asChild variant="outline">
                <Link href="/">Back to Home</Link>
              </Button>
            </CardContent>
          </Card>
        ) : data ? (
          <div className="space-y-6">
            <Card className="border-green-100 shadow-xl overflow-hidden">
              <div className="bg-green-600 h-2 w-full"></div>
              <CardHeader className="text-center pb-2">
                <div className="flex justify-center mb-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <CheckCircle2 className="h-8 w-8 text-green-600" />
                  </div>
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900">Verified Certificate</CardTitle>
                <CardDescription>This certificate is authentic and was issued by Ethio Study</CardDescription>
              </CardHeader>

              <CardContent className="pt-6">
                {/* Visual Certificate Preview (Mock) */}
                <div className="mb-8 flex justify-center">
                  <div className="relative w-full max-w-[500px] aspect-[1.414/1] bg-[#fdfbf7] shadow-lg border p-6 flex flex-col items-center justify-center text-center overflow-hidden rounded-sm">
                    {/* Decorative Borders */}
                    <div className="absolute inset-2 border-[0.5px] border-gray-800 opacity-20"></div>
                    <div className="absolute inset-3 border-[1px] border-[#c41e3a] opacity-30"></div>

                    <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-800 mb-1">
                      Certificate
                    </div>
                    <div className="text-[6px] uppercase tracking-widest text-gray-500 mb-4">
                      of Completion
                    </div>

                    <div className="text-[6px] italic text-gray-400 mb-2">
                      THIS IS PROUDLY PRESENTED TO
                    </div>
                    <div className="text-[20px] font-serif italic text-[#c41e3a] mb-2 leading-none">
                      {data.studentName}
                    </div>

                    <div className="w-24 border-b border-gray-100 my-2"></div>

                    <div className="text-[5px] uppercase text-gray-400 mb-1">
                      FOR SUCCESSFULLY COMPLETING THE COURSE
                    </div>
                    <div className="text-[12px] font-bold uppercase text-gray-800 line-clamp-2 px-6">
                      {data.courseName}
                    </div>

                    <div className="mt-auto w-full flex flex-col items-center pb-2">
                      <div className="text-[6px] text-gray-400 uppercase mb-1 tracking-widest">
                        Official Signature
                      </div>
                      {/* Compact SVG Scribble */}
                      <svg className="w-16 h-6 mb-1 text-[#003366] opacity-90" viewBox="0 0 100 40" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <path d="M10 25C15 5 25 5 30 20C35 35 45 10 55 15C65 20 70 35 90 25" />
                        <path d="M5 32C35 28 65 35 95 30" />
                      </svg>
                      <div className="w-32 border-b-[1px] border-gray-300 mb-1"></div>
                      <div className="text-[6px] text-gray-400 uppercase tracking-widest">
                        Authorized Certification Board
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex items-start gap-3">
                      <User className="h-5 w-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Recipient</p>
                        <p className="text-lg font-semibold text-gray-900">{data.studentName}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <BookOpen className="h-5 w-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Course</p>
                        <p className="text-lg font-semibold text-gray-900">{data.courseName}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Calendar className="h-5 w-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Issue Date</p>
                        <p className="text-lg font-semibold text-gray-900">{data.completionDate}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Award className="h-5 w-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Certificate ID</p>
                        <p className="text-lg font-mono text-gray-900">{data.certificateId}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-8 border-t border-gray-100 flex flex-col sm:flex-row gap-4 justify-center">
                    <Button asChild className="gap-2">
                      <a href={data.certificateUrl} target="_blank" rel="noopener noreferrer">
                        <Download className="h-4 w-4" />
                        Download PDF
                      </a>
                    </Button>
                    <Button asChild variant="outline">
                      <Link href="/courses">Browse More Courses</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : null}
        
        <div className="mt-12 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Ethio Study Learning Platform. All rights reserved.</p>
          <p className="mt-1">Verified via Ethio Study Secure Certification System.</p>
        </div>
      </div>
    </div>
  );
}
