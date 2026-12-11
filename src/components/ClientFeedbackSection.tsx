import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "./ui/Shared";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatarSrc: string;
  quote: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 0,
    name: "Emily",
    role: "Social Media Influencer",
    avatarSrc: "/assets/sections/client-feedback/avatar-woman.webp",
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    id: 1,
    name: "Zin Min Khant",
    role: "Business Owner",
    avatarSrc: "/assets/sections/client-feedback/avatar-woman.webp",
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    id: 2,
    name: "Emily",
    role: "Social Media Influencer",
    avatarSrc: "/assets/sections/client-feedback/avatar-man-glasses.webp",
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    id: 3,
    name: "Zin Min Khant",
    role: "Business Owner",
    avatarSrc: "/assets/sections/client-feedback/avatar-man-smile.webp",
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
];

// Repeated 3x for seamless infinite desktop carousel sliding
const DESKTOP_TRACK = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];
const TICK_POSITIONS = [25, 50, 75, 100];

function TestimonialCard({
  item,
  dimmed = false,
  onClick,
}: {
  item: Testimonial;
  dimmed?: boolean;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`flex w-full shrink-0 cursor-pointer flex-col gap-[12px] transition-opacity duration-500 lg:w-[510px] ${
        dimmed ? "opacity-30 hover:opacity-60" : "opacity-100"
      }`}
    >
      {/* Speech Bubble */}
      <div className="flex flex-col items-start">
        <div className="warm-gradient-border relative flex min-h-[257px] w-full flex-col items-start gap-[24px] overflow-hidden rounded-[20px] px-[28px] py-[36px] sm:px-[40px] sm:py-[48px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[20px]"
          >
            <div
              className="absolute inset-0 rounded-[20px]"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, #1a1a1a 29.71%, rgba(26, 26, 26, 0) 75.895%)",
              }}
            />
            <img
              alt=""
              src="/assets/shared/backgrounds/review-card-texture.webp"
              className="size-full rounded-[20px] object-cover opacity-20 mix-blend-overlay"
            />
          </div>

          {/* 5 White Stars Pill */}
          <div className="relative z-10 flex items-center gap-[4px] rounded-[8px] bg-[#1a1a1a] px-[10px] py-[8px]">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="relative size-[16px] overflow-hidden">
                <div className="absolute inset-[7.75%_5.6%_7.6%_5.57%]">
                  <img
                    alt=""
                    src="/assets/sections/client-feedback/review-star.svg"
                    className="block size-full max-w-none"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Quote */}
          <p className="relative z-10 font-geist text-[14px] font-normal leading-[1.5] text-[#d2d2d2]">
            {item.quote}
          </p>
        </div>

        {/* Speech Bubble Pointer Tip */}
        <div className="h-[23px] w-[78px] shrink-0">
          <img
            alt=""
            src="/assets/sections/client-feedback/speech-bubble-pointer.svg"
            className="block size-full max-w-none"
          />
        </div>
      </div>

      {/* Author */}
      <div className="flex items-center gap-[14px] pl-[8px]">
        <div className="relative size-[70px] shrink-0 overflow-hidden rounded-full border-2 border-[#ff8a3d]">
          <img
            alt={item.name}
            src={item.avatarSrc}
            className="size-full object-cover"
          />
        </div>
        <div className="flex flex-col gap-[4px]">
          <p className="font-geist text-[16px] font-semibold leading-[1.5] text-[#ff8a3d]">
            {item.name}
          </p>
          <p className="font-geist text-[14px] font-normal leading-[1.5] text-[#d2d2d2]">
            {item.role}
          </p>
        </div>
      </div>
    </div>
  );
}

export function ClientFeedbackSection() {
  const count = TESTIMONIALS.length;
  // Track index inside DESKTOP_TRACK (starts at middle copy index 5 => testimonial 1)
  const [trackIndex, setTrackIndex] = useState(count + 1);
  const [animateTrack, setAnimateTrack] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [progressAnimate, setProgressAnimate] = useState(true);
  const dragStartX = useRef<number | null>(null);
  const twoFingerStartX = useRef<number | null>(null);
  const twoFingerCurrentX = useRef<number | null>(null);
  const dragged = useRef(false);
  const barRef = useRef<HTMLDivElement>(null);

  const activeIndex = ((trackIndex % count) + count) % count;
  const progressPercent = TICK_POSITIONS[activeIndex] ?? 25;

  // Auto-advance through all feedbacks continuously (pauses on hover/touch)
  useEffect(() => {
    if (isPaused) return;
    const timer = window.setTimeout(() => {
      setAnimateTrack(true);
      setProgressAnimate(true);

      if (activeIndex === count - 1) {
        setAnimateTrack(false);
        setProgressAnimate(false);
        setTrackIndex(count);
        window.requestAnimationFrame(() => {
          setAnimateTrack(true);
          setProgressAnimate(true);
        });
      } else {
        setTrackIndex((prev) => prev + 1);
      }
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [activeIndex, isPaused, count]);

  // Silently re-center trackIndex into the middle copy [count .. 2*count - 1] after transition
  const handleTransitionEnd = () => {
    if (trackIndex >= count * 2 || trackIndex < count) {
      setAnimateTrack(false);
      setTrackIndex(count + activeIndex);
    }
  };

  useEffect(() => {
    if (!animateTrack) {
      const id = window.requestAnimationFrame(() => {
        setAnimateTrack(true);
      });
      return () => window.cancelAnimationFrame(id);
    }
  }, [animateTrack]);

  const goToLogicalIndex = (idx: number) => {
    setAnimateTrack(true);
    setTrackIndex(count + idx);
  };

  const handleBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = barRef.current?.getBoundingClientRect();
    if (!rect) return;
    const ratio = (e.clientX - rect.left) / rect.width;
    const clamped = Math.max(0, Math.min(count - 1, Math.floor(ratio * count)));
    goToLogicalIndex(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    dragStartX.current = e.clientX;
    dragged.current = false;
    setIsPaused(true);
    setAnimateTrack(false);
    setDragOffset(0);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    if (Math.abs(delta) > 4) dragged.current = true;
    setDragOffset(delta);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    setAnimateTrack(true);
    setDragOffset(0);

    if (Math.abs(delta) >= 40) {
      setTrackIndex((prev) => (delta < 0 ? prev + 1 : prev - 1));
    }

    window.setTimeout(() => {
      dragged.current = false;
      setIsPaused(false);
    }, 500);
  };

  const handlePointerCancel = () => {
    dragStartX.current = null;
    dragged.current = false;
    setAnimateTrack(true);
    setDragOffset(0);
    setIsPaused(false);
  };

  const getTouchMidpoint = (touches: {
    readonly length: number;
    readonly [index: number]: { readonly clientX: number };
  }) => {
    if (touches.length < 2) return null;
    return (touches[0].clientX + touches[1].clientX) / 2;
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 2) return;
    const midpoint = getTouchMidpoint(e.touches);
    if (midpoint === null) return;
    twoFingerStartX.current = midpoint;
    twoFingerCurrentX.current = midpoint;
    dragged.current = true;
    setIsPaused(true);
    setAnimateTrack(false);
    setDragOffset(0);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 2 || twoFingerStartX.current === null) return;
    const midpoint = getTouchMidpoint(e.touches);
    if (midpoint === null) return;
    e.preventDefault();
    twoFingerCurrentX.current = midpoint;
    setDragOffset(midpoint - twoFingerStartX.current);
  };

  const handleTouchEnd = () => {
    if (twoFingerStartX.current === null) return;
    const startX = twoFingerStartX.current;
    const endX = twoFingerCurrentX.current ?? startX;
    const delta = endX - startX;
    twoFingerStartX.current = null;
    twoFingerCurrentX.current = null;

    setAnimateTrack(true);
    setDragOffset(0);

    if (Math.abs(delta) >= 40) {
      setTrackIndex((prev) => (delta < 0 ? prev + 1 : prev - 1));
    }

    window.setTimeout(() => {
      dragged.current = false;
      setIsPaused(false);
    }, 500);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      setAnimateTrack(true);
      setTrackIndex((prev) => (e.key === "ArrowRight" ? prev + 1 : prev - 1));
    }
  };

  return (
    <section
      id="testimonials"
      className="relative w-full overflow-hidden py-[64px] lg:py-[72px]"
      data-node-id="1:11445"
    >
      <div className="flex flex-col items-center gap-[48px] lg:gap-[60px]">
        <div className="section-container flex flex-col items-center">
          <SectionHeading
            tag="Testimonial"
            className="max-w-[885px]"
            title={
              <>
                Client feedback on our{" "}
                <span className="block text-[#ff8a3d]">
                  Cheap SMM Panel Services
                </span>
              </>
            }
            description={
              <p className="max-w-[660px]">
                Nothing speaks louder than the voices of satisfied customers. At
                inforisen, we pride ourselves on the positive impacts we&apos;ve
                made on our clients.
              </p>
            }
          />
        </div>

        {/* Desktop Continuous Sliding 4-Card Showcase */}
        <div
          className="relative hidden h-[366px] w-full touch-pan-y cursor-grab overflow-hidden select-none active:cursor-grabbing lg:block"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handlePointerCancel}
          data-node-id="1:11464"
        >
          <div
            onTransitionEnd={handleTransitionEnd}
            className={`absolute left-1/2 top-0 flex gap-[30px] ${
              animateTrack ? "transition-transform duration-500 ease-out" : ""
            }`}
            style={{
              transform: `translate3d(${-525 - trackIndex * 540 + dragOffset}px, 0, 0)`,
            }}
          >
            {DESKTOP_TRACK.map((item, slotIdx) => {
              const isCenterPair =
                slotIdx === trackIndex || slotIdx === trackIndex + 1;
              return (
                <TestimonialCard
                  key={`${item.id}-${slotIdx}`}
                  item={item}
                  dimmed={!isCenterPair}
                  onClick={() => {
                    if (dragged.current) return;
                    setAnimateTrack(true);
                    setTrackIndex(slotIdx);
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Sliding Carousel */}
        <div
          className="section-container touch-pan-y cursor-grab select-none active:cursor-grabbing lg:hidden"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handlePointerCancel}
        >
          <div className="mx-auto w-full max-w-[510px] overflow-hidden">
            <div
              onTransitionEnd={handleTransitionEnd}
              className={`flex w-full ${animateTrack ? "transition-transform duration-500 ease-out" : ""}`}
              style={{
                transform: `translate3d(calc(${(-trackIndex * 100).toFixed(3)}% + ${dragOffset}px), 0, 0)`,
              }}
            >
              {DESKTOP_TRACK.map((item, slotIdx) => (
                <div
                  key={`${item.id}-${slotIdx}`}
                  className="w-full shrink-0 px-0.5"
                >
                  <TestimonialCard item={item} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Progress Bar */}
        <div className="section-container">
          <div
            ref={barRef}
            onClick={handleBarClick}
            role="slider"
            aria-label="Testimonial carousel progress"
            aria-valuemin={1}
            aria-valuemax={count}
            aria-valuenow={activeIndex + 1}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            className="relative flex h-[24px] w-full cursor-pointer items-center select-none"
            data-node-id="1:11573"
          >
            {/* Track */}
            <div className="relative h-[10px] w-full overflow-hidden rounded-[5px] bg-[#8c8c8c]/25">
              {/* Gradient Progress Fill */}
              <div
                className={`h-full rounded-[4px] ${progressAnimate ? "transition-[width] duration-500 ease-out" : ""}`}
                style={{
                  width: `${progressPercent}%`,
                  backgroundImage:
                    "linear-gradient(90deg, #4BF2B7 0%, #FF8A3D 42%, #FDF5A6 96%)",
                }}
              />
            </div>

            {/* Vertical Tick Markers */}
            {TICK_POSITIONS.map((pos, i) => (
              <button
                key={pos}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goToLogicalIndex(Math.min(count - 1, i));
                }}
                aria-label={`View testimonial ${Math.min(count, i + 1)}`}
                style={{ left: `${pos}%` }}
                className="absolute top-[3px] h-[18px] w-px -translate-x-1/2 cursor-pointer bg-[#f1f1f1]/85"
              />
            ))}

            {/* Glowing Gradient Ring Thumb */}
            <div
              className={`pointer-events-none absolute top-1/2 size-[20px] -translate-x-1/2 -translate-y-1/2 rounded-full p-[4px] ${progressAnimate ? "transition-[left] duration-500 ease-out" : ""}`}
              style={{
                left: `${progressPercent}%`,
                backgroundImage:
                  "linear-gradient(110deg, #FF7700 0%, #7F60F9 100%)",
              }}
            >
              <div className="size-full rounded-full bg-black" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
