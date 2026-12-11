import { useState } from 'react';
import { GlowButton, SectionHeading } from './ui/Shared';

interface AudienceItem {
  id: string;
  title: string;
  description: string;
}

const AUDIENCE_ITEMS: AudienceItem[] = [
  {
    id: 'agencies',
    title: 'Digital Marketing Agencies',
    description:
      'Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry: more volume, less friction, better margins.',
  },
  {
    id: 'ecommerce',
    title: 'E-commerce & Local Businesses',
    description:
      'Strong social proof directly increases conversion rates for online stores and local storefronts. Use targeted followers, post engagement, and country-specific traffic to build immediate buyer trust across Facebook, Instagram, TikTok, and Google without burning through ad budgets.',
  },
  {
    id: 'influencers',
    title: 'Influencers & Content Creators',
    description:
      'Consistent early engagement helps new posts, reels, and videos gain traction in platform algorithms. Creators use our gradual drip-feed delivery to keep growth natural while attracting brand sponsorships and collaborations.',
  },
  {
    id: 'musicians',
    title: 'Musicians & Artists',
    description:
      'Promote new tracks, music videos, and albums across Spotify, SoundCloud, YouTube, and TikTok from a single panel. Combine plays, saves, monthly listeners, and social buzz to support every release window.',
  },
  {
    id: 'startups',
    title: 'Startups & New Brands',
    description:
      'Launching from zero makes cold outreach and paid acquisition harder. Establish credible social channels across LinkedIn, X (Twitter), Instagram, and Discord from day one starting at just $0.01/1K with no minimum contracts.',
  },
  {
    id: 'nonprofits',
    title: 'Non-Profits & Event Organisers',
    description:
      'Amplify awareness campaigns, community drives, and upcoming events quickly across Telegram, Facebook, and Instagram so important announcements reach a wider audience on schedule.',
  },
];

interface WhoCanBenefitSectionProps {
  onAction: () => void;
}

export function WhoCanBenefitSection({ onAction }: WhoCanBenefitSectionProps) {
  const [openId, setOpenId] = useState<string>('agencies');

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="who-can-benefit"
      className="relative w-full overflow-hidden py-[80px] lg:py-[173px]"
      data-node-id="1:11131"
    >
      {/* Flowing Wave Contour Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[1283px] w-[1920px] -translate-x-1/2 overflow-hidden"
        data-node-id="1:11132"
      >
        <div
          className="absolute inset-[0.03%_-27.89%_-9.81%_-27.92%] opacity-12"
          data-node-id="1:11134"
        >
          <img
            alt=""
            src="/assets/sections/who-can-benefit/wave-contour.svg"
            className="block size-full max-w-none"
          />
        </div>
      </div>

      {/* Main Content */}
      <div
        className="section-container relative z-10 flex flex-col items-start justify-between gap-[48px] lg:flex-row lg:gap-[80px]"
        data-node-id="1:11158"
      >
        {/* Left Column */}
        <div
          className="flex w-full max-w-[520px] flex-col items-start gap-[32px]"
          data-node-id="1:11159"
        >
          <SectionHeading
            align="left"
            tag="Who can benefit"
            title={
              <span className="capitalize">
                <span className="text-[#ff8a3d]">Who Can Benefit</span> from
                <span className="block">Our SMM Services?</span>
              </span>
            }
            description={
              <p className="max-w-[440px]">
                From solo creators to large agencies, our panel serves anyone who needs faster, more
                reliable social media growth at a price that makes sense for their budget.
              </p>
            }
          />

          <GlowButton showArrow onClick={onAction} className="px-[28px]">
            Don&apos;t Wait
          </GlowButton>
        </div>

        {/* Right Accordion */}
        <div
          className="flex w-full max-w-[685px] flex-col items-start"
          data-node-id="1:11182"
        >
          {AUDIENCE_ITEMS.map((item) => {
            const isOpen = item.id === openId;
            return (
              <div
                key={item.id}
                className={`relative w-full overflow-hidden transition-[border-radius,border-color] duration-300 ease-out ${
                  isOpen
                    ? 'rounded-[16px] border-b-[0.5px] border-[#8c8c8c]'
                    : 'rounded-none border-b border-[#8f542e]'
                }`}
              >
                {/* Smoothly fading orange gradient background for active item */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ease-out ${
                    isOpen ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    backgroundImage:
                      'linear-gradient(106.38deg, rgb(255, 138, 61) 10.054%, rgb(198, 53, 8) 118.93%)',
                  }}
                />

                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="relative z-10 flex w-full cursor-pointer items-start justify-between gap-[20px] px-[24px] py-[22px] text-left sm:px-[32px] sm:py-[24px]"
                >
                  <div className="flex flex-1 flex-col">
                    <span className="font-geist text-[18px] font-semibold leading-[1.5] text-[#f7f2f2] sm:text-[20px]">
                      {item.title}
                    </span>

                    <div
                      className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out ${
                        isOpen
                          ? 'mt-[12px] grid-rows-[1fr] opacity-100'
                          : 'mt-0 grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="font-geist text-[14px] font-medium leading-[1.5] text-[#f7f2f2]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  <span
                    className={`relative mt-0.5 flex size-[28px] shrink-0 items-center justify-center rounded-[8px] transition-colors duration-300 ease-out ${
                      isOpen ? 'bg-[#f7f2f2]' : 'bg-[#ff8a3d]'
                    }`}
                  >
                    <img
                      alt=""
                      src="/assets/sections/faq/accordion-minus.svg"
                      className={`absolute size-[16px] transition-all duration-300 ease-out ${
                        isOpen ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'
                      }`}
                    />
                    <img
                      alt=""
                      src="/assets/sections/faq/accordion-plus.svg"
                      className={`absolute size-[16px] transition-all duration-300 ease-out ${
                        isOpen ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'
                      }`}
                    />
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
