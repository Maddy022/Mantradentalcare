"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, ArrowRight, MoveHorizontal } from "lucide-react";

export function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPosition(percent);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    handleMove(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSliderPosition((prev) => Math.max(5, prev - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSliderPosition((prev) => Math.min(95, prev + 5));
    }
  };

  return (
    <section className="py-20 bg-white border-b border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Story & Features */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 bg-surface text-primary px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border border-border">
              <Sparkles className="w-4 h-4 text-primary" /> Real Patient Results
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary font-heading leading-tight tracking-tight">
              See The Smile Transformation
            </h2>

            <p className="text-base text-text-secondary leading-relaxed">
              Drag the interactive slider to compare clinical results. Using custom porcelain veneers, laser whitening, and clear aligners, we craft natural, luminous smiles.
            </p>

            <div className="space-y-3 pt-2">
              {[
                { title: "Laser Teeth Whitening", desc: "Visibly brighter smiles in a comfortable single-sitting session." },
                { title: "Custom Porcelain Veneers", desc: "Fix chips, gaps, and discoloration with natural aesthetics." },
                { title: "Clear Aligners / Invisalign", desc: "Discreet alignment for teens and adults." },
              ].map((item, i) => (
                <div key={i} className="p-4 rounded-2xl bg-surface/60 border border-border hover:border-primary/40 transition-colors">
                  <h4 className="font-bold text-text-primary text-sm">{item.title}</h4>
                  <p className="text-xs text-text-secondary mt-0.5">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 text-primary font-bold text-sm hover:text-primary-dark group"
              >
                <span>View Full Smile Gallery (12+ Cases)</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive Before/After Comparison */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900 select-none">
              <div
                ref={containerRef}
                role="slider"
                tabIndex={0}
                aria-label="Before and after smile comparison slider"
                aria-valuemin={5}
                aria-valuemax={95}
                aria-valuenow={Math.round(sliderPosition)}
                className="relative h-[340px] sm:h-[420px] md:h-[480px] w-full cursor-ew-resize overflow-hidden touch-none focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/40"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onKeyDown={handleKeyDown}
              >
                {/* AFTER Image (Full background) */}
                <Image
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=85"
                  alt="After Smile Transformation"
                  fill
                  className="object-cover object-center pointer-events-none"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />

                {/* AFTER Label */}
                <div className="absolute top-4 right-4 bg-primary/95 backdrop-blur-xs text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-lg z-20 pointer-events-none">
                  AFTER: Radiant Smile
                </div>

                {/* BEFORE Image (Clipped with clip-path for exact alignment on all viewports) */}
                <div
                  className="absolute inset-0 pointer-events-none z-10"
                  style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                >
                  <Image
                    src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=85"
                    alt="Before Smile Transformation"
                    fill
                    className="object-cover object-center pointer-events-none filter saturate-50 contrast-95"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                  />
                </div>

                {/* BEFORE Label */}
                <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-xs text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-lg z-20 pointer-events-none">
                  BEFORE Treatment
                </div>

                {/* Drag Divider Line */}
                <div
                  className="absolute top-0 bottom-0 z-30 pointer-events-none"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-0 bottom-0 -left-[1.5px] w-[3px] bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)]"></div>

                  {/* Circular Drag Handle */}
                  <div
                    className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white shadow-xl border-2 border-primary flex items-center justify-center text-primary transition-transform ${
                      isDragging ? "scale-110" : "scale-100"
                    }`}
                  >
                    <MoveHorizontal className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Slider Footer Caption */}
              <div className="bg-[#09221B] text-white p-4 px-6 flex items-center justify-between gap-4 text-xs sm:text-sm">
                <span className="font-semibold text-emerald-200 inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  Case #104: Full Porcelain Veneer Makeover
                </span>
                <span className="text-white/70 inline-flex items-center gap-1.5 shrink-0">
                  <MoveHorizontal className="w-3.5 h-3.5" />
                  Drag to compare
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
