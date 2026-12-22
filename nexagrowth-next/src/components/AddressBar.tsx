"use client";
import React, { useSyncExternalStore } from "react";

interface AddressBarProps {
  slug: string;
}

const emptySubscribe = () => () => {};

export default function AddressBar({ slug }: AddressBarProps) {
  const origin = useSyncExternalStore(
    emptySubscribe,
    () => window.location.origin,
    () => "https://www.nexagrowth.xyz"
  );
  const url = `${origin}/tools/${slug}`;

  return (
    <div className="text-[15.5px] text-foreground/45 font-mono select-all bg-black/20 border border-glass-border px-4 py-0.5 rounded-md max-w-[200px] sm:max-w-none truncate">
      {url}
    </div>
  );
}
