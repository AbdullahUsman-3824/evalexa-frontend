"use client";

import { useState } from "react";
import RecruiterSidebar from "@/components/recruiter/layout/RecruiterSidebar";
import RecruiterTopNav from "@/components/recruiter/layout/RecruiterTopNav";
import { ProtectedRoute } from "@/components/protected-route";

export default function RecruiterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#F4F7FF]">
        {/* Sidebar */}
        <RecruiterSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        {/* Main Content Area */}
        <div className="lg:ml-60 min-h-screen min-w-0 flex flex-col overflow-x-clip">
          {/* Top Navigation */}
          <RecruiterTopNav onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
          {/* Page Content */}
          <main className="min-w-0 flex-1">{children}</main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
