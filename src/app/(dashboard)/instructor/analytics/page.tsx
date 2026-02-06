"use client";

import RoleGuard from "@/features/auth/components/RoleGuard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const analyticsData = [
  { course: "Intro to Web Dev", students: 45, views: 1200, revenue: "$450" },
  { course: "Advanced React", students: 32, views: 800, revenue: "$640" },
  { course: "Node.js Mastery", students: 28, views: 650, revenue: "$560" },
  { course: "Python for Beginners", students: 19, views: 300, revenue: "$190" },
];

export default function InstructorAnalyticsPage() {
  return (
    <RoleGuard allowedRoles={['TEACHER', 'INSTRUCTOR']}>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Performance Analytics</h1>
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4 pt-6">
              <CardHeader>
                <CardTitle>Course Performance</CardTitle>
                <CardDescription>
                  View detailed engagement and revenue metrics for your top courses.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Course Name</TableHead>
                      <TableHead>Students</TableHead>
                      <TableHead>Views</TableHead>
                      <TableHead className="text-right">Revenue</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {analyticsData.map((item) => (
                      <TableRow key={item.course}>
                        <TableCell className="font-medium">{item.course}</TableCell>
                        <TableCell>{item.students}</TableCell>
                        <TableCell>{item.views}</TableCell>
                        <TableCell className="text-right">{item.revenue}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card className="col-span-3 pt-6">
              <CardHeader>
                <CardTitle>Recent Enrollments</CardTitle>
                <CardDescription>Latest student activity.</CardDescription>
              </CardHeader>
              <CardContent>
                 <div className="space-y-8">
                    <div className="flex items-center">
                        <div className="ml-4 space-y-1">
                          <p className="text-sm font-medium leading-none">Abebe Kebede</p>
                          <p className="text-sm text-muted-foreground">Enrolled in Advanced React</p>
                        </div>
                        <div className="ml-auto font-medium">+ $20.00</div>
                    </div>
                    <div className="flex items-center">
                         <div className="ml-4 space-y-1">
                          <p className="text-sm font-medium leading-none">Sara Tesfaye</p>
                          <p className="text-sm text-muted-foreground">Enrolled in Python for Beginners</p>
                        </div>
                         <div className="ml-auto font-medium">+ $10.00</div>
                    </div>
                 </div>
              </CardContent>
            </Card>
        </div>
      </div>
    </RoleGuard>
  );
}
