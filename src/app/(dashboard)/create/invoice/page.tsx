// app/dashboard/create/page.tsx
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import SignOutButton from "@/components/SignOutButton";
import { InvoiceCreationForm } from "@/components/invoice/InvoiceCreationForm";

export default async function CreateInvoice() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/auth/signin");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation - Only visible when not in dashboard layout */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 lg:hidden">
        <div className="flex justify-between items-center">
          <h1 className="text-lg font-semibold">Create Invoice</h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">
              {session.user.firstName} {session.user.lastName}
            </span>
            <SignOutButton />
          </div>
        </div>
      </div>

      {/* Main Invoice Creation Form */}
      <InvoiceCreationForm />
    </div>
  );
}
