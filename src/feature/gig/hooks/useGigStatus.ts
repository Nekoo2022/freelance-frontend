import { useEffect, useState } from "react";

export function useGigStatus() {
  const [activeStatus, setActiveStatus] = useState<"DRAFT" | "PUBLISHED" | "ARCHIVED">("DRAFT");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedStatus = localStorage.getItem("activeStatus") as "DRAFT" | "PUBLISHED" | "ARCHIVED" | null;
    if (savedStatus) {
      setActiveStatus(savedStatus);
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("activeStatus", activeStatus);
    }
  }, [activeStatus, mounted]);

  return { activeStatus, setActiveStatus };
}
