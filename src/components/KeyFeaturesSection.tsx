import { useEffect, useRef, useState } from 'react';
import { SectionHeading } from './ui/Shared';

interface FeatureCard {
  id: string;
  title: string;
  description: string;
  iconSrc: string;
  iconClass: string;
}

const FEATURE_CARDS: FeatureCard[] = [
  {
    id: 'api-integration',
    title: 'API Integration',
    description:
      'Our SMM panel API runs on REST with JSON response, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration.',
    iconSrc: '/assets/sections/key-features/api-integration.webp',
    iconClass: 'size-[80px]',
  },
  {
    id: 'mass-order',
    title: 'Mass Order',
    description:
      'Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign. The more you order, the more you save.',
    iconSrc: '/assets/sections/key-features/mass-order.webp',
    iconClass: 'size-[70px]',
  },
  {
    id: 'drip-feed',
    title: 'Drip Feed System',
    description:
      'Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.',
    iconSrc: '/assets/sections/key-features/drip-feed.webp',
    iconClass: 'h-[71px] w-[80px]',
  },
];

interface KeyFeaturesSectionProps {
  id?: string;
}

export function KeyFeaturesSection({ id = 'features' }: KeyFeaturesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [pressedArrow, setPressedArrow] = useState<'prev' | 'next' | null>(null);
  const touchStartX = useRef<number | null>(null);
  const pressTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (pressTimerRef.current !== null) {
        window.clearTimeout(pressTimerRef.current);
      }
    };
  }, []);

  const flashArrow = (dir: 'prev' | 'next') => {
    setPressedArrow(dir);
    if (pressTimerRef.current !== null) {
      window.clearTimeout(pressTimerRef.current);
    }
    pressTimerRef.current = window.setTimeout(() => {
      setPressedArrow(null);
    }, 220);
  };

  const handlePrev = () => {
    flashArrow('prev');
    setActiveIndex((prev) => (prev - 1 + FEATURE_CARDS.length) % FEATURE_CARDS.length);
  };

  const handleNext = () => {
    flashArrow('next');
    setActiveIndex((prev) => (prev + 1) % FEATURE_CARDS.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 40) return;
    if (deltaX < 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  return (
    <section
      id={id}
      className="relative w-full overflow-hidden py-[64px] lg:py-[79px]"
      data-node-id="1:10748"
    >
      {/* Background Radial Warm Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[914px] w-[1920px] -translate-x-1/2"
        data-node-id="1:10749"
      >
        <div className="absolute inset-[-21.88%_-26.04%]">
          <img
            alt=""
            src="/assets/sections/key-features/radial-glow.svg"
            className="block size-full max-w-none"
          />
        </div>
      </div>

      <div className="section-container relative z-10 flex flex-col items-center gap-[40px] lg:gap-[60px]">
        <SectionHeading
          tag="Key Features"
          className="max-w-[885px]"
          title={
            <>
              Key Features of <span className="text-[#ff8a3d]">Our SMM Panel</span>
            </>
          }
          description={
            <p className="max-w-[660px]">
              From API integration to drip-feed control, every feature in our SMM panel is built to
              give resellers, creators, and agencies full control over how their orders run.
            </p>
          }
        />

        {/* Responsive Carousel (< lg) / 3-Column Grid (lg+) */}
        <div
          className="mx-auto w-full max-w-[480px] overflow-hidden lg:max-w-none lg:overflow-visible"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          data-node-id="1:10771"
        >
          <div
            className="flex transition-transform duration-300 ease-out lg:grid lg:grid-cols-3 lg:gap-[31px] lg:!transform-none"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {FEATURE_CARDS.map((card, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={card.id}
                  onClick={() => setActiveIndex(index)}
                  className="w-full shrink-0 px-0.5 lg:w-auto lg:px-0"
                >
                  <div
                    className={`flex h-full min-h-[340px] cursor-pointer flex-col items-start rounded-[20px] border-4 bg-[#231f20] p-[24px] drop-shadow-[0px_4px_2px_#00000040] transition-all duration-200 sm:p-[32px] lg:min-h-[361px] ${
                      isActive
                        ? 'border-[#8f542e] lg:border-[#8f542e] lg:shadow-[0_12px_36px_rgba(255,138,61,0.08)]'
                        : 'border-[#8f542e] hover:border-[#ff8a3d]/70'
                    }`}
                  >
                    <div className="flex w-full flex-col items-start gap-[24px] sm:gap-[32px]">
                      {/* 80x80 Icon Container */}
                      <div className="relative flex size-[80px] shrink-0 items-center justify-center overflow-hidden rounded-[16px] border-4 border-[#8f542e] bg-[#231f20] shadow-[inset_16px_12px_9px_2px_#ffffff1a]">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute left-[calc(50%+0.33px)] top-[calc(50%-0.5px)] h-[253px] w-[342px] -translate-x-1/2 -translate-y-1/2"
                        >
                          <img
                            alt=""
                            src="/assets/sections/key-features/card-backdrop.svg"
                            className="block size-full max-w-none"
                          />
                        </div>
                        <div className={`relative z-10 shrink-0 ${card.iconClass}`}>
                          <img
                            alt={card.title}
                            src={card.iconSrc}
                            className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
                          />
                        </div>
                        <div className="pointer-events-none absolute inset-[-4px] rounded-[inherit] shadow-[inset_16px_12px_9px_2px_#ffffff1a]" />
                      </div>

                      {/* Card Text */}
                      <div className="flex flex-col gap-[8px]">
                        <h3 className="font-geist text-[20px] font-semibold leading-[1.5] text-[#ff8a3d]">
                          {card.title}
                        </h3>
                        <p className="font-geist text-[14px] font-medium leading-[1.5] text-[#d2d2d2]">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Slider Controls — single center bar + arrows orange on hover, press, or click */}
        <div className="flex items-center gap-[20px] sm:gap-[24px]" data-node-id="1:10811">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous feature"
            className="group relative flex size-[32px] cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-110 active:scale-95 sm:size-[20px]"
          >
            <div className="relative size-[14px]">
              <img
                alt=""
                src="/assets/sections/key-features/carousel-arrow.svg"
                className={`block size-full max-w-none -scale-y-100 transition-opacity duration-150 group-hover:opacity-0 group-active:opacity-0 ${
                  pressedArrow === 'prev' ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <img
                alt=""
                src="/assets/sections/key-features/carousel-arrow-active.svg"
                className={`absolute inset-0 block size-full max-w-none -scale-y-100 transition-opacity duration-150 group-hover:opacity-100 group-active:opacity-100 ${
                  pressedArrow === 'prev' ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </div>
          </button>

          <div
            className="h-[4px] w-[30px] shrink-0 rounded-[12px] bg-[#ff8a3d]"
            data-node-id="1:10814"
          />

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next feature"
            className="group relative flex size-[32px] cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-110 active:scale-95 sm:size-[20px]"
          >
            <div className="relative size-[14px]">
              <img
                alt=""
                src="/assets/sections/key-features/carousel-arrow.svg"
                className={`block size-full max-w-none rotate-180 transition-opacity duration-150 group-hover:opacity-0 group-active:opacity-0 ${
                  pressedArrow === 'next' ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <img
                alt=""
                src="/assets/sections/key-features/carousel-arrow-active.svg"
                className={`absolute inset-0 block size-full max-w-none rotate-180 transition-opacity duration-150 group-hover:opacity-100 group-active:opacity-100 ${
                  pressedArrow === 'next' ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
