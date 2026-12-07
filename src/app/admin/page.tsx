import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { getSiteData } from "@/lib/store";
import { AdminDashboard } from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    redirect("/admin/login");
  }

  const data = await getSiteData();
  return <AdminDashboard initialData={data} />;
}
