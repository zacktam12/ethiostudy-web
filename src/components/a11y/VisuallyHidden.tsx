"use client";

import * as VisuallyHiddenPrimitive from "@radix-ui/react-visually-hidden";
import React from "react";

export const VisuallyHidden = ({ children }: { children: React.ReactNode }) => {
  return (
    <VisuallyHiddenPrimitive.Root>
      {children}
    </VisuallyHiddenPrimitive.Root>
  );
};
