"use client";
import Navbar from "@/components/admin/Navbar";
import Sidebar from "@/components/admin/Sidebar";
import React, { useState } from "react";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  return (
    <>
      <div className="w-full flex h-svh max-h-svh">
        <Sidebar isSidebarOpen={isSidebarOpen} />
        <div className="h-full flex-1">
          <div className="flex h-full flex-col overflow-y-scroll">
            <div className="z-[100] sticky top-0 w-full">
              <Navbar toggleSidebar={toggleSidebar} />
            </div>
            <div className="py-2 px-5">
              <main>{children}</main>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
