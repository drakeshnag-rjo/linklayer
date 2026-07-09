"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

// The OAuth callback redirects to /?connected=1 — forward those users into
// the app instead of leaving them on the marketing page with no visible
// change in auth state.
export default function ConnectedRedirect() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get("connected") === "1") {
      router.replace("/app");
    }
  }, [searchParams, router]);

  return null;
}
