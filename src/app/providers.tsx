"use client";

import type { ReactNode } from "react";
import { BrandProvider, ResultDialogHost, Toaster } from "@credigit/web-ui";

import tenant from "@/config/tenant.json";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <BrandProvider tenantId={tenant.id} initialBrand={tenant.brand}>
      {children}
      <Toaster />
      <ResultDialogHost />
    </BrandProvider>
  );
}
