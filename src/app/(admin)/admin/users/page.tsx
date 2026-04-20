import { Metadata } from "next";
import UsersPageClient from "@/app/(admin)/components/UsersPageClient";

export const metadata: Metadata = {
  title: "Users | EthioStudy Admin",
  description: "Manage student, teacher, and admin accounts in the EthioStudy platform.",
};

export default function UsersPage() {
  return <UsersPageClient />;
}