"use client";

import { Download } from "lucide-react";
import { resourceData } from "@/types/resource";
import { generateDownloadableHTML } from "@/lib/export-utils";

export function DownloadButton() {
  const handleDownload = () => {
    const html = generateDownloadableHTML(resourceData);
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "ml-resources.html";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <button
      onClick={handleDownload}
      className="absolute bottom-6 right-6 p-3 rounded-full bg-zinc-800
                   hover:bg-zinc-700 transition-colors shadow-lg
                   hover:shadow-zinc-900/50 focus:outline-none
                   focus:ring-2 focus:ring-zinc-700/50 focus:ring-offset-2
                   focus:ring-offset-zinc-900 border border-zinc-700"
      title="Download Resources"
    >
      <Download className="w-5 h-5 text-gray-400 hover:text-gray-300" />
    </button>
  );
}
