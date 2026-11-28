"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";

interface WorkspaceUIContextValue {
  recruiterViewOpen: boolean;
  setRecruiterViewOpen: (open: boolean) => void;
  closeAllOverlays: () => void;
}

const WorkspaceUIContext = createContext<WorkspaceUIContextValue | null>(null);

export function WorkspaceUIProvider({ children }: { children: React.ReactNode }) {
  const [recruiterViewOpen, setRecruiterViewOpen] = useState(false);

  const closeAllOverlays = useCallback(() => {
    setRecruiterViewOpen(false);
  }, []);

  const value = useMemo(
    () => ({
      recruiterViewOpen,
      setRecruiterViewOpen,
      closeAllOverlays,
    }),
    [recruiterViewOpen, closeAllOverlays]
  );

  return (
    <WorkspaceUIContext.Provider value={value}>{children}</WorkspaceUIContext.Provider>
  );
}

export function useWorkspaceUI(): WorkspaceUIContextValue {
  const ctx = useContext(WorkspaceUIContext);
  if (!ctx) {
    throw new Error("useWorkspaceUI must be used within WorkspaceUIProvider");
  }
  return ctx;
}
