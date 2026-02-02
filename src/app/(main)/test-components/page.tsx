"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DashboardCard } from "@/components/common/DashboardCard";
import { VideoPlayer } from "@/components/common/VideoPlayer";
import { DataTable } from "@/components/common/DataTable";
import { Modal } from "@/components/common/Modal";
import { useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { toast } from "sonner";

// Test Data for Table
type Payment = {
  id: string;
  amount: number;
  status: "pending" | "processing" | "success" | "failed";
  email: string;
};

const columns: ColumnDef<Payment>[] = [
  {
    accessorKey: "status",
    header: "Status",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "amount",
    header: "Amount",
  },
];

const data: Payment[] = [
  {
    id: "728ed52f",
    amount: 100,
    status: "pending",
    email: "m@example.com",
  },
  {
    id: "489e1d42",
    amount: 125,
    status: "processing",
    email: "example@gmail.com",
  },
];

export default function TestComponentsPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-3xl font-bold">Component Test Page</h1>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Buttons</h2>
        <div className="flex gap-4">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Inputs</h2>
        <div className="grid w-full max-w-sm items-center gap-1.5">
          <Label htmlFor="email">Email</Label>
          <Input type="email" id="email" placeholder="Email" />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Dashboard Card</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <DashboardCard title="Total Users" description="Active users this month">
            <p className="text-3xl font-bold">1,234</p>
          </DashboardCard>
          
          <DashboardCard 
            title="Course Progress" 
            footer={<Button className="w-full">Continue Learning</Button>}
          >
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-blue-600 w-2/3"></div>
            </div>
            <p className="mt-2 text-sm text-gray-500">66% Complete</p>
          </DashboardCard>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Data Table</h2>
        <DataTable columns={columns} data={data} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Modal & Toast</h2>
        <div className="flex gap-4">
          <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
          <Button onClick={() => toast("Event has been created", {
            description: "Sunday, December 03, 2023 at 9:00 AM",
            action: {
              label: "Undo",
              onClick: () => console.log("Undo"),
            },
          })}>Show Toast</Button>
        </div>

        <Modal 
          title="Example Modal" 
          description="This is a description." 
          isOpen={modalOpen} 
          onClose={() => setModalOpen(false)}
          footer={<Button onClick={() => setModalOpen(false)}>Close</Button>}
        >
          <p>Modal content goes here.</p>
        </Modal>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Video Player</h2>
        <div className="md:w-1/2">
           {/* Use a placeholder video */}
           <VideoPlayer url="https://www.youtube.com/watch?v=LXb3EKWsInQ" />
        </div>
      </section>
    </div>
  );
}
