"use client";

import dynamic from "next/dynamic";

const Canvas3DContent = dynamic(
  () => import("./Canvas3DContent"),
  { ssr: false }
);

interface Canvas3DProps {
  mode: "particles" | "network";
}

export default function Canvas3D({ mode }: Canvas3DProps) {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
      <Canvas3DContent mode={mode} />
    </div>
  );
}
