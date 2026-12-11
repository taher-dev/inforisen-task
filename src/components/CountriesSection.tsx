import { useEffect, useRef, useState } from 'react';
import { SectionHeading } from './ui/Shared';

interface CountryItem {
  id: string;
  title: string;
  description: string;
  side: 'left' | 'right';
  desktopPosClass: string;
}

const COUNTRY_ITEMS: CountryItem[] = [
  {
    id: 'usa',
    title: 'Best SMM Panel in the USA',
    description:
      'YouTube dominates social media growth in the US market. It covers subscribers, watch time, views, and live stream services, everything American creators and brands need to grow and monetise faster.',
    side: 'left',
    desktopPosClass: 'left-0 top-[24px]',
  },
  {
    id: 'india',
    title: 'Best SMM Panel in India',
    description:
      "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. Inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market.",
    side: 'right',
    desktopPosClass: 'right-0 top-[208px]',
  },
  {
    id: 'bangladesh',
    title: 'Best SMM Panel in Bangladesh',
    description:
      'bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction.',
    side: 'left',
    desktopPosClass: 'left-0 top-[392px]',
  },
  {
    id: 'uk',
    title: 'Best SMM Panel in the UK',
    description:
      'Facebook remains the dominant platform for UK businesses and brands. Inforisen provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns.',
    side: 'right',
    desktopPosClass: 'right-0 top-[576px]',
  },
];

const COUNTRY_FLAGS = [
  { name: 'USA', src: '/assets/sections/countries/usa-flag.webp' },
  { name: 'India', src: '/assets/sections/countries/india-flag.webp' },
  { name: 'Bangladesh', src: '/assets/sections/countries/bangladesh-flag.webp' },
  { name: 'UK', src: '/assets/sections/countries/uk-flag.webp' },
];

const TIMELINE_WIDTH = 1400;
const TIMELINE_HEIGHT = 802;

export function CountriesSection() {
  const stageWrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = stageWrapperRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(Math.min(1, width / TIMELINE_WIDTH));
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="countries"
      className="relative w-full overflow-hidden py-[64px] lg:py-[80px]"
      data-node-id="1:11584"
    >
      {/* Full-Section Warm Diagonal Corner Glows matching Figma 1:11585 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 68% 58% at 0% 0%, rgba(255, 138, 61, 0.3) 0%, rgba(128, 69, 31, 0.14) 45%, rgba(0, 0, 0, 0) 75%), radial-gradient(ellipse 68% 58% at 100% 100%, rgba(255, 138, 61, 0.3) 0%, rgba(128, 69, 31, 0.14) 45%, rgba(0, 0, 0, 0) 75%)',
        }}
      />

      <div className="section-container relative z-10 flex flex-col items-center gap-[56px] lg:gap-[80px]">
        <SectionHeading
          tag="SMM Panel Provider"
          className="max-w-[885px]"
          title={
            <>
              Best SMM Panel Provider <span className="text-[#ff8a3d]">By Countries</span>
            </>
          }
          description={
            <p className="max-w-[585px]">
              The best SMM panel provider by country varies based on specific needs and preferences,
              but several stand out in key regions
            </p>
          }
        />

        {/* Desktop & Laptop Staggered Timeline (lg+ exact 1400x802 Figma proportions) */}
        <div
          ref={stageWrapperRef}
          className="relative hidden w-full max-w-[1400px] lg:block"
          style={{ height: `${Math.round(TIMELINE_HEIGHT * scale)}px` }}
        >
          <div
            className="absolute left-1/2 top-0 h-[802px] w-[1400px] origin-top"
            style={{ transform: `translateX(-50%) scale(${scale})` }}
          >
            {/* Center Spine + Glowing Brackets Connector SVG */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[441px] top-0 h-[802px] w-[518px]"
              data-node-id="1:11627"
            >
              <div className="absolute inset-[-0.37%_0]">
                <img
                  alt=""
                  src="/assets/sections/countries/timeline-connector.svg"
                  className="block size-full max-w-none"
                />
              </div>
            </div>

            {COUNTRY_ITEMS.map((item) => (
              <div
                key={item.id}
                className={`warm-gradient-border absolute flex h-[202px] w-[597px] flex-col items-start bg-[#ffffff0d] p-[40px] ${
                  item.side === 'left'
                    ? 'rounded-br-[16px] rounded-tr-[16px]'
                    : 'rounded-bl-[16px] rounded-tl-[16px]'
                } ${item.desktopPosClass}`}
              >
                <div className="flex flex-col gap-[8px]">
                  <h3 className="font-geist text-[20px] font-semibold leading-[1.5] text-[#ff8a3d]">
                    {item.title}
                  </h3>
                  <p className="w-[494px] font-geist text-[14px] font-normal leading-[1.5] text-[#d2d2d2]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tablet & Mobile Vertical Timeline (< lg) */}
        <div className="relative flex w-full max-w-[680px] flex-col gap-[24px] pl-7 lg:hidden">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-[7px] top-6 w-[2px] rounded-full bg-gradient-to-b from-[#fdf5a6]/80 via-[#ff8a3d] to-[#ff8a3d]/80 opacity-70"
          />

          {COUNTRY_ITEMS.map((item) => (
            <div key={item.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-7 top-8 size-[16px] rounded-full bg-[#ff8a3d] shadow-[0_0_12px_rgba(255,138,61,0.75)]"
              />
              <div className="warm-gradient-border flex flex-col gap-[8px] rounded-[16px] bg-[#ffffff0d] p-[24px] sm:p-[32px]">
                <h3 className="font-geist text-[18px] font-semibold leading-[1.5] text-[#ff8a3d] sm:text-[20px]">
                  {item.title}
                </h3>
                <p className="font-geist text-[14px] font-normal leading-[1.5] text-[#d2d2d2]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Summary + Country Flags Card */}
        <div
          className="flex w-full max-w-[888px] flex-col items-center gap-[16px] rounded-[16px] bg-[#ffffff0d] p-[24px] sm:p-[32px]"
          data-node-id="1:11616"
        >
          <p className="max-w-[824px] text-center font-geist text-[14px] font-medium leading-[1.5] text-[#f7f2f2]">
            These providers excel in their respective countries by offering tailored solutions,
            understanding local dynamics, and delivering results that meet the unique needs of
            businesses and individuals in the{' '}
            <span className="font-semibold text-[#ff8a3d]">UK, USA, India, and Bangladesh.</span>
          </p>

          <div
            className="grid grid-cols-2 gap-[8px] sm:flex sm:flex-wrap sm:items-center sm:justify-center"
            data-node-id="1:11618"
          >
            {COUNTRY_FLAGS.map((flag) => (
              <div
                key={flag.name}
                className="relative h-[58px] w-[100px] shrink-0 overflow-hidden rounded-[4px]"
              >
                <img
                  alt={`${flag.name} flag`}
                  src={flag.src}
                  className="size-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
