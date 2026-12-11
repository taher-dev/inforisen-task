import { GlowButton, SectionHeading } from './ui/Shared';

interface StorySectionProps {
  onOpenSignUp: () => void;
}

export function StorySection({ onOpenSignUp }: StorySectionProps) {
  return (
    <section
      id="story"
      className="relative w-full overflow-hidden py-[62px] lg:min-h-[705px]"
      data-node-id="1:10817"
    >
      {/* Background Light Rays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[705px] w-[1920px] -translate-x-1/2 overflow-hidden"
        data-node-id="1:10818"
      >
        <div
          className="absolute left-[calc(50%+1.36px)] top-[-472px] h-[1213.998px] w-[1876.724px] -translate-x-1/2"
          data-node-id="1:10819"
        >
          <div className="absolute inset-[-8.24%_-4.1%_-2.17%_-4.26%]">
            <img
              alt=""
              src="/assets/sections/story/light-rays.svg"
              className="block size-full max-w-none"
            />
          </div>
        </div>
      </div>

      {/* Content Container */}
      <div
        className="section-container relative z-10 flex flex-col items-center justify-between gap-[48px] lg:flex-row lg:gap-[80px] xl:gap-[160px]"
        data-node-id="1:10830"
      >
        {/* Left Story Copy + CTA */}
        <div
          className="flex w-full max-w-[520px] flex-col items-start gap-[32px]"
          data-node-id="1:10831"
        >
          <SectionHeading
            align="left"
            tag="SMM Panel Services Provider"
            title={
              <span className="capitalize">
                The Story Behind <span className="text-[#ff8a3d]">Inforisen</span>
              </span>
            }
            description={
              <div className="flex flex-col gap-[8px]">
                <p>
                  Inforisen started in 2020 after our founder experienced overpriced panels, frequent
                  scams, slow delivery, and poor refunds firsthand. So we built what the market was
                  missing.
                </p>
                <p>
                  Today, a team of 10 runs the platform 24/7, delivering 2.4M+ orders across 20+
                  countries, including the USA, UK, India, Thailand, Philippines, and Nigeria. We
                  never ask for your password or bank details. Our Trade License is publicly listed,
                  and every transaction runs through verified payment gateways.
                </p>
                <p>
                  We exist because resellers, creators, and businesses deserve a panel they can
                  actually trust.
                </p>
              </div>
            }
          />

          <GlowButton
            iconSrc="/assets/shared/icons/account-action.svg"
            onClick={onOpenSignUp}
            className="px-[28px]"
          >
            Sign Up for Free
          </GlowButton>
        </div>

        {/* Right Concentric Emblem Artwork */}
        <div
          className="relative flex w-full max-w-[600px] items-center justify-center lg:w-[639px] lg:shrink-0"
          data-node-id="1:10857"
        >
          <div className="relative aspect-[600/580] w-full max-w-[600px]">
            <img
              alt="Inforisen trusted growth emblem"
              src="/assets/sections/story/trusted-growth-emblem.svg"
              className="block size-full max-w-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
