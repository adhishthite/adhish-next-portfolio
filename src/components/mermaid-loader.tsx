"use client";

import dynamic from "next/dynamic";

function MermaidSkeleton() {
  return (
    <div className="mermaid-frame" aria-busy="true">
      <span className="sr-only">Loading diagram</span>
      <div aria-hidden className="mermaid-skeleton" />
    </div>
  );
}

export const LazyMermaid = dynamic(
  () => import("./mermaid").then((mod) => mod.Mermaid),
  { ssr: false, loading: MermaidSkeleton },
);
