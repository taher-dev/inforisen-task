import { GlowButton, SectionTag } from './ui/Shared';

interface GlobalGrowthSectionProps {
  onGetInTouch?: () => void;
}

const DECORATIVE_STARS = [
  { src: '/assets/sections/global-growth/orange-star-14.svg', className: 'left-[996px] top-[25px] size-[14px]' },
  { src: '/assets/sections/global-growth/orange-star-21.svg', className: 'left-[127px] top-[328px] size-[21px]' },
  { src: '/assets/sections/global-growth/orange-star-56.svg', className: 'left-[495px] top-[300px] size-[56px]' },
  { src: '/assets/sections/global-growth/orange-star-28.svg', className: 'left-[738.94px] top-[189px] size-[28px]' },
  { src: '/assets/sections/global-growth/orange-star-16.svg', className: 'left-[249.09px] top-[98.09px] size-[15.82px]' },
  { src: '/assets/sections/global-growth/orange-star-28.svg', className: 'left-[1133px] top-[272px] size-[28px]' },
  { src: '/assets/sections/global-growth/orange-star-14.svg', className: 'left-[1427.84px] top-[173px] size-[14px]' },
  { src: '/assets/sections/global-growth/orange-star-14.svg', className: 'left-[1780px] top-[106px] size-[14px]' },
];

export function GlobalGrowthSection({ onGetInTouch }: GlobalGrowthSectionProps) {
  return (
    <section
      id="about"
      className="relative w-full overflow-hidden py-[64px] lg:py-[80px]"
      data-node-id="1:9580"
    >
      {/* Decorative scattered stars matching Figma 1920px canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-full w-[1920px] -translate-x-1/2"
        data-node-id="1:9593"
      >
        {DECORATIVE_STARS.map((star, index) => (
          <div key={index} className={`absolute opacity-50 ${star.className}`}>
            <img alt="" src={star.src} className="block size-full max-w-none" />
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="section-container relative z-10 flex flex-col items-start justify-between gap-[36px] lg:flex-row lg:items-center lg:gap-[80px]">
        {/* Left Title Block */}
        <div
          className="flex w-full max-w-[585px] flex-col items-start gap-[16px]"
          data-node-id="1:9581"
        >
          <SectionTag>Global Leader in SMM</SectionTag>

          <div className="flex flex-col items-start gap-[8px]" data-node-id="1:9584">
            <h2
              className="font-geist-mono text-[28px] font-semibold leading-[1.33] tracking-[-1.44px] text-[#ff8a3d] sm:text-[36px] sm:leading-[47.96px]"
              data-node-id="1:9585"
            >
              #1 Global Growth Platform
              <span className="sr-only">™</span>
            </h2>

            <p
              className="font-geist-mono text-[24px] font-medium leading-[1.4] tracking-[-1.28px] text-[#f7f2f2] sm:text-[32px]"
              data-node-id="1:9586"
            >
              Join us&nbsp;today, and let&apos;s take your social media expertise to the next level!
            </p>
          </div>
        </div>

        {/* Right Paragraph + CTA */}
        <div
          className="flex w-full max-w-[584px] flex-col items-start gap-[24px]"
          data-node-id="1:9587"
        >
          <p
            className="font-geist text-[15px] font-medium leading-[1.5] text-[#d2d2d2] sm:text-[16px]"
            data-node-id="1:9588"
          >
            We started as a wholesale SMM panel built for resellers. We grew into a platform trusted
            by creators, agencies, and brands across 20+ countries,
            <br className="hidden sm:inline" /> with one dashboard, fast delivery, and pricing that
            actually leaves room for profit.
          </p>

          <GlowButton
            showArrow
            onClick={onGetInTouch}
            className="px-[28px]"
          >
            Get In Touch
          </GlowButton>
        </div>
      </div>
    </section>
  );
}
