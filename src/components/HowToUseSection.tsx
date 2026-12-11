import { GlowButton, OutlineButton, SectionHeading } from './ui/Shared';

interface HowToUseSectionProps {
  onOpenSignUp: () => void;
}

interface StepItem {
  id: string;
  badgeSrc: string;
  badgeTopClass: string;
  badgeIconClass: string;
  title: string;
  description: string;
  ctaLabel: string;
  primaryCta?: boolean;
  targetSection?: string;
}

const STEPS: StepItem[] = [
  {
    id: 'step-1',
    badgeSrc: '/assets/sections/how-to-use/step-1.svg',
    badgeTopClass: 'top-[35px]',
    badgeIconClass: 'size-[24.39px]',
    title: 'Sign Up',
    description:
      'Sign up with your email in under 2 minutes. No verification delays, no setup fees.',
    ctaLabel: 'Sign Up Now',
    primaryCta: true,
  },
  {
    id: 'step-2',
    badgeSrc: '/assets/sections/how-to-use/step-2.svg',
    badgeTopClass: 'top-[40px]',
    badgeIconClass: 'size-[24px]',
    title: 'Add Funds',
    description:
      'Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.',
    ctaLabel: 'Check Payment Methods',
    targetSection: 'payment-methods',
  },
  {
    id: 'step-3',
    badgeSrc: '/assets/sections/how-to-use/step-3.svg',
    badgeTopClass: 'top-[40px]',
    badgeIconClass: 'size-[24px]',
    title: 'Browse Our Services',
    description:
      '4,562+ services across 12 platforms — find the right service for your campaign.',
    ctaLabel: 'Check Our Service',
    targetSection: 'services',
  },
  {
    id: 'step-4',
    badgeSrc: '/assets/sections/how-to-use/step-4-5.svg',
    badgeTopClass: 'top-[40px]',
    badgeIconClass: 'size-[24px]',
    title: 'Place Your Order',
    description:
      'Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.',
    ctaLabel: 'Sign Up Now',
  },
  {
    id: 'step-5',
    badgeSrc: '/assets/sections/how-to-use/step-4-5.svg',
    badgeTopClass: 'top-[40px]',
    badgeIconClass: 'size-[24px]',
    title: 'Get Result',
    description:
      'Small orders start within 1 minute. Track live delivery status directly from your dashboard.',
    ctaLabel: 'Sign Up Now',
  },
];

export function HowToUseSection({ onOpenSignUp }: HowToUseSectionProps) {
  const handleStepAction = (step: StepItem) => {
    if (step.targetSection) {
      const el = document.getElementById(step.targetSection);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    onOpenSignUp();
  };

  return (
    <section
      id="how-to-use"
      className="relative w-full overflow-hidden py-[80px] lg:py-[110px]"
      data-node-id="1:9800"
    >
      {/* Subtle Ambient World Globe Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[190px] h-[980px] w-[1400px] -translate-x-1/2 opacity-25"
        data-node-id="1:9801"
      >
        <div className="relative size-full overflow-hidden">
          <img
            alt=""
            src="/assets/shared/backgrounds/world-map.svg"
            className="absolute left-1/2 top-[-120px] h-[960px] w-[1920px] -translate-x-1/2 opacity-55"
          />
          <svg
            viewBox="0 0 1400 980"
            fill="none"
            className="absolute inset-0 size-full"
          >
            <circle
              cx="700"
              cy="470"
              r="390"
              stroke="#ff8a3d"
              strokeOpacity="0.16"
              strokeDasharray="4 8"
            />
            <circle
              cx="700"
              cy="470"
              r="510"
              stroke="#ff8a3d"
              strokeOpacity="0.12"
              strokeDasharray="3 10"
            />
            <ellipse
              cx="700"
              cy="470"
              rx="640"
              ry="240"
              transform="rotate(-14 700 470)"
              stroke="#ff8a3d"
              strokeOpacity="0.14"
              strokeDasharray="5 9"
            />
            <circle cx="240" cy="180" r="10" fill="#ff8a3d" fillOpacity="0.18" />
            <circle cx="1180" cy="240" r="12" fill="#ff8a3d" fillOpacity="0.16" />
            <circle cx="820" cy="790" r="12" fill="#ff8a3d" fillOpacity="0.18" />
            <circle cx="460" cy="830" r="14" fill="#ff8a3d" fillOpacity="0.14" />
          </svg>
        </div>
      </div>

      <div className="section-container relative z-10 flex flex-col items-center gap-[52px] lg:gap-[60px]">
        <SectionHeading
          tag="How does SMM Panel Work?"
          className="max-w-[675px]"
          title={
            <span className="capitalize">
              Want to start placing orders on our panel?{' '}
              <span className="block text-[#ff8a3d]">Follow these easy steps.</span>
            </span>
          }
        />

        {/* Steps Grid */}
        <div
          className="grid w-full grid-cols-1 gap-x-[60px] gap-y-[36px] lg:grid-cols-2 lg:gap-y-[60px]"
          data-node-id="1:10554"
        >
          {STEPS.map((step) => (
            <div key={step.id} className="relative pl-[16px]" data-name={step.id}>
              {/* Step Card */}
              <div className="warm-gradient-border relative flex min-h-[234px] w-full flex-col items-start justify-between gap-[24px] overflow-hidden rounded-[20px] bg-[#231f20] px-[28px] py-[32px] sm:px-[40px]">
                {/* Abstract Geometric Overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[calc(50%+156px)] top-[-1px] h-[706px] w-[942px] -translate-x-1/2"
                >
                  <img
                    alt=""
                    src="/assets/sections/how-to-use/card-geometric-overlay.svg"
                    className="block size-full max-w-none"
                  />
                </div>

                <div className="relative z-10 flex max-w-[550px] flex-col gap-[12px]">
                  <h3 className="font-geist text-[22px] font-semibold leading-[1.5] text-[#f7f2f2] sm:text-[24px]">
                    {step.title}
                  </h3>
                  <p className="font-geist text-[14px] font-medium leading-[1.5] text-[#d2d2d2]">
                    {step.description}
                  </p>
                </div>

                <div className="relative z-10">
                  {step.primaryCta ? (
                    <GlowButton
                      iconSrc="/assets/shared/icons/account-action.svg"
                      onClick={() => handleStepAction(step)}
                      className="px-[28px]"
                    >
                      {step.ctaLabel}
                    </GlowButton>
                  ) : (
                    <OutlineButton
                      variant="accent"
                      onClick={() => handleStepAction(step)}
                      className="px-[28px]"
                    >
                      {step.ctaLabel}
                    </OutlineButton>
                  )}
                </div>
              </div>

              {/* Overlapping Orange Roman Numeral Badge */}
              <div
                className={`absolute left-0 z-20 flex size-[32px] items-center justify-center rounded-[4px] bg-gradient-to-b from-[#ff8a3d] to-[#fe6511b3] p-[4px] backdrop-blur-[2px] ${step.badgeTopClass}`}
              >
                <img
                  alt=""
                  src={step.badgeSrc}
                  className={`block shrink-0 ${step.badgeIconClass}`}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <GlowButton
          showArrow
          onClick={onOpenSignUp}
          className="w-[170px] px-[28px]"
        >
          Get Started
        </GlowButton>
      </div>
    </section>
  );
}
