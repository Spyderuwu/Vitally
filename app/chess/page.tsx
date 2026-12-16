"use client";

import dynamic from "next/dynamic";

// The chess scene on its own: same studio, no paper plane and no scroll story.
// Add ?embed to hide the panel and let the cursor drive the sun.
const Studio = dynamic(() => import("@/components/Studio"), { ssr: false });

export default function ChessPage() {
  return <Studio only="chess" />;
}
