"use client";

import React, { Component, ErrorInfo, ReactNode, useEffect, useState } from "react";

interface GuardProps {
  children: ReactNode;
  fallbackImage?: string;
  fallbackLabel?: string;
}

interface BoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<GuardProps, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_err: Error, _info: ErrorInfo) {
    // Gracefully show static studio photograph fallback
  }

  render() {
    if (this.state.hasError) {
      return (
        <StaticStudioFallback
          image={this.props.fallbackImage || "/img/911-carrera.webp"}
          label={this.props.fallbackLabel}
        />
      );
    }
    return this.props.children;
  }
}

function StaticStudioFallback({
  image,
  label,
}: {
  image: string;
  label?: string;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#050506]">
      <img
        src={image}
        alt={label || "GOOD WHEELS Porsche showcase"}
        className="h-full w-full object-cover object-center opacity-85"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-transparent to-[#050506]/60" />
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-black/60 px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[#b4b8c2] backdrop-blur-md">
        Studio Preview Mode · WebGL Unavailable
      </div>
    </div>
  );
}

export function WebGLGuard({
  children,
  fallbackImage,
  fallbackLabel,
}: GuardProps) {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }
  }, []);

  if (supported === false) {
    return (
      <StaticStudioFallback
        image={fallbackImage || "/img/911-carrera.webp"}
        label={fallbackLabel}
      />
    );
  }

  return (
    <CanvasErrorBoundary fallbackImage={fallbackImage} fallbackLabel={fallbackLabel}>
      {children}
    </CanvasErrorBoundary>
  );
}
