"use client";

import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { useScrollToTop } from "@/hooks/useScrollToTop";

// Smoothly scrolls to the top whenever the route changes.
const ScrollToTop = () => {
  useScrollToTop();
  return null;
};

export function Providers({ children }: { children: React.ReactNode }) {
  // Created lazily so the client is never shared between requests.
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <ScrollToTop />
        {children}
      </TooltipProvider>
    </QueryClientProvider>
  );
}
