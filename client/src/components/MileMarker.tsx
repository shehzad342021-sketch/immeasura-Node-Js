/**
 * MileMarker — A wooden sign post with fillable Life & Business goal fields
 * Design: Topographic Explorer — rustic wooden markers along the dirt road
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface MileMarkerProps {
  year: string;
  subtitle: string;
  side: "left" | "right";
  index: number;
  isBhag?: boolean;
  lifeGoal: string;
  businessGoal: string;
  onLifeGoalChange: (value: string) => void;
  onBusinessGoalChange: (value: string) => void;
}

export default function MileMarker({
  year,
  subtitle,
  side,
  index,
  isBhag = false,
  lifeGoal,
  businessGoal,
  onLifeGoalChange,
  onBusinessGoalChange,
}: MileMarkerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: side === "left" ? -50 : 50, y: 20 }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex ${side === "left" ? "justify-start" : "justify-end"}`}
      style={{ width: "100%" }}
    >
      {/* Connector line to road center — dashed, rustic feel */}
      <div
        className={`absolute top-[2.2rem] ${side === "left" ? "right-[2%] sm:right-0 left-[55%] sm:left-[50%]" : "left-[2%] sm:left-0 right-[55%] sm:right-[50%]"} h-[2px]`}
      >
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `repeating-linear-gradient(${side === "left" ? "to left" : "to right"}, #B8860B 0px, #B8860B 6px, transparent 6px, transparent 12px)`,
            opacity: 0.35,
          }}
        />
        {/* Dot at road end */}
        <div
          className={`absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#B8860B]/50 border border-[#B8860B]/30 ${side === "left" ? "right-0" : "left-0"}`}
        />
      </div>

      {/* Marker card */}
      <div
        className={`relative w-[82%] sm:w-[43%] ${side === "left" ? "mr-auto pl-3 sm:pl-0" : "ml-auto pr-3 sm:pr-0"}`}
      >
        {/* Wooden sign header */}
        <div className="relative">
          {/* Sign board */}
          <div
            className={`
              relative inline-flex items-center gap-2.5 px-5 py-2.5
              ${isBhag
                ? "bg-gradient-to-r from-[#9A7209] via-[#D4A843] to-[#9A7209] shadow-lg shadow-amber-900/25 rounded-sm"
                : "bg-gradient-to-br from-[#5D4037] via-[#4E342E] to-[#3E2723] shadow-md shadow-stone-900/30 rounded-sm"
              }
            `}
          >
            {/* Wood grain texture overlay */}
            <div
              className="absolute inset-0 rounded-sm opacity-15"
              style={{
                backgroundImage: `repeating-linear-gradient(
                  85deg,
                  transparent,
                  transparent 3px,
                  rgba(255,255,255,0.06) 3px,
                  rgba(255,255,255,0.06) 5px
                )`,
              }}
            />

            {isBhag && (
              <svg className="w-5 h-5 text-white/90 relative z-10 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            )}

            <span
              className={`
                relative z-10 font-display font-bold tracking-[0.15em]
                ${isBhag ? "text-white text-sm sm:text-base" : "text-[#D4A843] text-xs sm:text-sm"}
              `}
            >
              {year}
            </span>
          </div>

          {/* Post */}
          <div
            className="w-[3px] h-5 ml-7"
            style={{
              background: "linear-gradient(to bottom, #5D4037, #3E2723)",
            }}
          />
        </div>

        {/* Goal card */}
        <div
          className={`
            relative rounded-lg overflow-hidden transition-shadow duration-300
            ${isBhag
              ? "border-2 border-[#B8860B]/50 bg-gradient-to-br from-[#FFFBF0] via-[#FFF8EE] to-[#F5E6C8] shadow-xl shadow-amber-900/15 hover:shadow-2xl hover:shadow-amber-900/20"
              : "border border-[#C4A882]/35 bg-[#FFFBF0]/95 shadow-lg shadow-stone-900/8 hover:shadow-xl hover:shadow-stone-900/12"
            }
            backdrop-blur-sm
          `}
        >
          {/* Card header with subtitle */}
          <div className={`px-4 py-2.5 border-b ${isBhag ? "bg-[#B8860B]/8 border-[#B8860B]/15" : "bg-[#5D4037]/[0.03] border-[#C4A882]/20"}`}>
            <p className="text-[10px] sm:text-xs font-body font-semibold tracking-[0.1em] text-[#8D6E63] uppercase">
              {subtitle}
            </p>
          </div>

          {/* Goal fields */}
          <div className="p-4 sm:p-5 space-y-5">
            {/* Life Goal */}
            <div>
              <label className="flex items-center gap-1.5 text-[10px] sm:text-xs font-body font-bold text-[#4A6B2F] uppercase tracking-[0.12em] mb-2">
                <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                {isBhag ? "Your Big Hairy Audacious Goal" : "Personal Life Goal"}
              </label>
              <textarea
                className="goal-input min-h-[2.5rem]"
                rows={isBhag ? 3 : 2}
                placeholder={isBhag ? "Dream BIG — the goal that seems impossible. What is your ultimate WHY?" : "Where do you want to be in your personal life?"}
                value={lifeGoal}
                onChange={(e) => onLifeGoalChange(e.target.value)}
              />
            </div>

            {/* Divider */}
            <div className="w-8 h-[1px] bg-[#C4A882]/25" />

            {/* Business Goal */}
            <div>
              <label className="flex items-center gap-1.5 text-[10px] sm:text-xs font-body font-bold text-[#B8860B] uppercase tracking-[0.12em] mb-2">
                <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
                {isBhag ? "What Changes When You Arrive?" : "Business Goal"}
              </label>
              <textarea
                className="goal-input min-h-[2.5rem]"
                rows={isBhag ? 3 : 2}
                placeholder={isBhag ? "Who benefits? What changes for your family, your team, your community?" : "Where do you want your business to be?"}
                value={businessGoal}
                onChange={(e) => onBusinessGoalChange(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
