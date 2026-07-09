"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/app/Sidebar";
import { ToastProvider } from "@/components/app/Toast";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);

  // No /api/me endpoint on the backend — probe drafts to verify the session.
  // The api wrapper redirects to /login on 401, but we probe directly here to
  // avoid coupling to it.
  useEffect(() => {
    fetch("/api/drafts", { credentials: "include" }).then((res) => {
      if (res.status === 401) {
        window.location.href = "/login";
      } else {
        setReady(true);
      }
    });
  }, []);

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center text-muted">
        Loading…
      </div>
    );
  }

  return (
    <ToastProvider>
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-8">{children}</main>
      </div>
    </ToastProvider>
  );
}
