"use client";

import RoleGuard from "@/features/auth/components/RoleGuard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";

export default function AdminSettingsPage() {
  return (
    <RoleGuard allowedRoles={['ADMIN']}>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">System Settings</h1>

        <div className="grid gap-6">
            <Card className="pt-6">
                <CardHeader>
                    <CardTitle>General Settings</CardTitle>
                    <CardDescription>Configure platform-wide settings.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid gap-2">
                        <Label htmlFor="site-name">Site Name</Label>
                        <Input id="site-name" defaultValue="EthioStudy" />
                    </div>
                    <div className="grid gap-2">
                         <Label htmlFor="support-email">Support Email</Label>
                         <Input id="support-email" defaultValue="support@ethiostudy.com" />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button>Save Changes</Button>
                </CardFooter>
            </Card>

            <Card className="pt-6">
                <CardHeader>
                    <CardTitle>Feature Flags</CardTitle>
                    <CardDescription>Toggle specific features on or off.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                            <Label>Maintenance Mode</Label>
                            <p className="text-sm text-muted-foreground">Disable access for all users except admins.</p>
                        </div>
                        <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                             <Label>New User Registration</Label>
                             <p className="text-sm text-muted-foreground">Allow new users to sign up.</p>
                        </div>
                        <Switch defaultChecked />
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </RoleGuard>
  );
}
