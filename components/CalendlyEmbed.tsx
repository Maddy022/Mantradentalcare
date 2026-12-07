"use client";

import { InlineWidget } from "react-calendly";
import { useSyncExternalStore } from "react";

interface CalendlyEmbedProps {
  url: string;
}

const emptySubscribe = () => () => {};

export function CalendlyEmbed({ url }: CalendlyEmbedProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!isClient) {
    return (
      <div className="h-[700px] w-full bg-surface rounded-xl flex items-center justify-center text-text-secondary text-sm font-medium border border-border">
        Loading booking calendar...
      </div>
    );
  }

  return (
    <div className="calendly-wrapper w-full rounded-xl overflow-hidden shadow-sm border border-border">
      <InlineWidget
        url={url}
        styles={{ height: "700px", minWidth: "320px" }}
        pageSettings={{
          backgroundColor: "ffffff",
          primaryColor: "0D7A5F",
          textColor: "0C261F",
        }}
      />
    </div>
  );
}
