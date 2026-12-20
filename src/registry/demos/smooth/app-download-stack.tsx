"use client";

import AppDownloadStack, {
  type AppData,
} from "@/registry/aistack/smooth/app-download-stack";
import { appIconSrc } from "@/registry/aistack/smooth/scene-art";
import { useEffect, useState } from "react";

const demoApps: AppData[] = ["Cutroom", "Mixdesk", "Pixelate", "Motionkit", "Encoder"].map(
  (name, index) => ({ icon: appIconSrc(name), id: index + 1, name })
);

const AppDownloadStackDemo = () => {
  const [selected, setSelected] = useState<number[]>([]);
  const [expanded, setExpanded] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  return (
    <>
      {notification ? (
        <div className="fixed top-4 right-4 z-50 rounded-lg border bg-background px-4 py-2 text-sm shadow-lg">
          {notification}
        </div>
      ) : null}
      <AppDownloadStack
        apps={demoApps}
        isExpanded={expanded}
        onChange={setSelected}
        onDownload={(selectedApps) =>
          setNotification(`Installing ${selectedApps.length} apps`)
        }
        onExpandChange={setExpanded}
        selectedApps={selected}
        title="Creator bundle"
      />
    </>
  );
};

export default AppDownloadStackDemo;
