import React from 'react';
import { GlowButton, SectionHeading } from './ui/Shared';

interface AdvantagesSectionProps {
  onBuyNow: () => void;
}

const ROCKET_ICON_LAYERS = [
  { src: '/assets/sections/advantages/rocket-layer-01.svg', pos: 'inset-[65.54%_65.54%_0.02%_0]' },
  { src: '/assets/sections/advantages/rocket-layer-02.svg', pos: 'inset-[30.66%_30.66%_3.85%_3.83%]' },
  { src: '/assets/sections/advantages/rocket-layer-03.svg', pos: 'inset-[63.71%_63.69%_9.57%_9.57%]' },
  { src: '/assets/sections/advantages/rocket-layer-04.svg', pos: 'inset-[56.25%_56.25%_16.58%_16.6%]' },
  { src: '/assets/sections/advantages/rocket-layer-05.svg', pos: 'inset-[56.25%_56.25%_16.58%_16.6%]' },
  { src: '/assets/sections/advantages/rocket-layer-06.svg', pos: 'inset-[56.25%_56.25%_16.58%_16.6%]' },
  { src: '/assets/sections/advantages/rocket-layer-07.svg', pos: 'inset-[65.55%_56.34%_16.67%_26.68%]' },
  { src: '/assets/sections/advantages/rocket-layer-08.svg', pos: 'inset-[67.07%_56.33%_16.67%_27.4%]' },
  { src: '/assets/sections/advantages/rocket-layer-09.svg', pos: 'inset-[5.18%_5.18%_20.04%_20.03%]' },
  { src: '/assets/sections/advantages/rocket-layer-10.svg', pos: 'inset-[7.89%_5.18%_20.05%_25.92%]' },
  { src: '/assets/sections/advantages/rocket-layer-11.svg', pos: 'inset-[7.89%_5.18%_20.05%_25.92%]' },
  { src: '/assets/sections/advantages/rocket-layer-12.svg', pos: 'inset-[33.5%_18.59%_25.43%_51.87%]' },
  { src: '/assets/sections/advantages/rocket-layer-13.svg', pos: 'inset-[0.01%_0.01%_72.17%_72.17%]' },
  { src: '/assets/sections/advantages/rocket-layer-14.svg', pos: 'inset-[0.01%_0.01%_72.17%_78.18%]' },
  { src: '/assets/sections/advantages/rocket-layer-15.svg', pos: 'inset-[40.18%_40.16%_20.03%_20.04%]' },
  { src: '/assets/sections/advantages/rocket-layer-16.svg', pos: 'inset-[18.59%_18.57%_51.86%_51.87%]' },
  { src: '/assets/sections/advantages/rocket-layer-17.svg', pos: 'inset-[22.21%_22.21%_55.49%_55.49%]' },
  { src: '/assets/sections/advantages/rocket-layer-18.svg', pos: 'inset-[43.73%_43.74%_33.58%_33.58%]' },
  { src: '/assets/sections/advantages/rocket-layer-19.svg', pos: 'inset-[50.25%_49.69%_20.05%_30.51%]' },
  { src: '/assets/sections/advantages/rocket-layer-20.svg', pos: 'inset-[49.67%_49.68%_26.66%_26.66%]' },
];

interface AdvantageItem {
  title: string;
  description: string;
  variant: 'bottom-glow' | 'top-glow';
  minHeightClass?: string;
  renderIcon: () => React.ReactNode;
}

const ADVANTAGE_CARDS: AdvantageItem[] = [
  {
    title: 'High-Quality Engagements',
    description:
      'Every service on our panel delivers real-looking engagement backed by both real accounts and bot-based sources, whichever fits your goal. Drop rates stay below 5% across most services, meaning the numbers you order hold after delivery. Whether you need volume at speed or quality that lasts, both options are available on the same panel.',
    variant: 'bottom-glow',
    minHeightClass: 'lg:min-h-[370px]',
    renderIcon: () => (
      <div className="relative size-[36px] overflow-hidden">
        <div className="absolute inset-[2.13%_-0.01%_2.13%_0.01%]">
          <img
            alt=""
            src="/assets/sections/advantages/high-quality-engagement.svg"
            className="block size-full max-w-none"
          />
        </div>
      </div>
    ),
  },
  {
    title: 'Wide Range of Services',
    description:
      'From Instagram and TikTok to LinkedIn, Spotify, Discord, Threads, and even website traffic, our SMM panel covers every major platform in one place. No need to juggle multiple providers for different campaigns.',
    variant: 'top-glow',
    minHeightClass: 'lg:min-h-[370px]',
    renderIcon: () => (
      <div className="relative size-[36px]">
        <img
          alt=""
          src="/assets/sections/advantages/platform-range.svg"
          className="block size-full max-w-none"
        />
      </div>
    ),
  },
  {
    title: 'User-Friendly Dashboard',
    description:
      'Everything runs from one dashboard: add funds, place orders, track deliveries, check refunds, raise support tickets, and stay updated on announcements, all from desktop or mobile. No complicated navigation, no switching between pages. First-time users find their way around without any guidance',
    variant: 'bottom-glow',
    minHeightClass: 'lg:min-h-[370px]',
    renderIcon: () => (
      <div className="relative size-[36px] overflow-hidden">
        {ROCKET_ICON_LAYERS.map((layer, idx) => (
          <div key={idx} className={`absolute ${layer.pos}`}>
            <img alt="" src={layer.src} className="block size-full max-w-none" />
          </div>
        ))}
      </div>
    ),
  },
  {
    title: 'Cost-Effective SMM Services\u00A0 (From $0.01)',
    description:
      'You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending. Regular buyers get exclusive discounts, and bulk orders run at wholesale rates, meaning the more you order, the more you save.',
    variant: 'bottom-glow',
    minHeightClass: 'lg:min-h-[370px]',
    renderIcon: () => (
      <div className="relative size-[60px]">
        <img
          alt=""
          src="/assets/sections/advantages/cost-effective.webp"
          className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
        />
      </div>
    ),
  },
  {
    title: '10+ methods Payment Systems',
    description:
      'Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, Dmoney, MCash, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways.',
    variant: 'top-glow',
    minHeightClass: 'lg:min-h-[370px]',
    renderIcon: () => (
      <div className="relative h-[80px] w-[73px]">
        <img
          alt=""
          src="/assets/sections/advantages/payment-systems.webp"
          className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
        />
      </div>
    ),
  },
  {
    title: 'Orders start in 1 minute',
    description:
      'Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run live from your dashboard.',
    variant: 'bottom-glow',
    minHeightClass: 'lg:min-h-[370px]',
    renderIcon: () => (
      <div className="relative size-[60px]">
        <img
          alt=""
          src="/assets/sections/advantages/fast-orders.webp"
          className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
        />
      </div>
    ),
  },
  {
    title: 'Avg response under 5 minutes (24/7 Support)',
    description:
      'Our support team is available around the clock across Telegram and Facebook. Reach us on Telegram, and most responses come back instantly maximum wait time is 5 minutes. Whether you are troubleshooting an order at midnight or managing a campaign over the weekend, someone is always ready. Support is available in English, Bangla, Hindi, and Urdu.',
    variant: 'bottom-glow',
    minHeightClass: 'lg:min-h-[391px]',
    renderIcon: () => (
      <div className="relative size-[50px]">
        <img
          alt=""
          src="/assets/sections/advantages/24-7-support.webp"
          className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
        />
      </div>
    ),
  },
  {
    title: 'Refund Opportunity',
    description:
      'Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund, no exceptions. Submit your request directly from the dashboard or contact our support team, and the amount gets credited to your panel balance within 12 hours. Every service qualifies, no fine print.',
    variant: 'top-glow',
    minHeightClass: 'lg:min-h-[391px]',
    renderIcon: () => (
      <div className="relative size-[70px]">
        <img
          alt=""
          src="/assets/sections/advantages/refunds.webp"
          className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
        />
      </div>
    ),
  },
  {
    title: 'Country-Specific Services',
    description:
      'Not all engagement is equal. Our panel offers country-specific services across 20+ countries, including the USA, UK, India, Brazil, the Arab, and more. So, your followers, likes, and views come from the audience that actually matters to your campaign.',
    variant: 'bottom-glow',
    minHeightClass: 'lg:min-h-[391px]',
    renderIcon: () => (
      <div className="relative h-[90px] w-[80px]">
        <img
          alt=""
          src="/assets/sections/advantages/country-specific-services.webp"
          className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
        />
      </div>
    ),
  },
];

export function AdvantagesSection({ onBuyNow }: AdvantagesSectionProps) {
  return (
    <section
      id="advantages"
      className="relative w-full overflow-hidden py-[70px] lg:py-[80px]"
      data-node-id="1:10893"
    >
      {/* Background Warm Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[1607px] w-[1920px] -translate-x-1/2"
        data-node-id="1:10894"
      >
        <div className="absolute left-0 top-0 h-[1469.921px] w-[1920px]">
          <div className="absolute inset-[-13.61%_-10.42%]">
            <img
              alt=""
              src="/assets/sections/advantages/ambient-glow.svg"
              className="block size-full max-w-none"
            />
          </div>
        </div>
        <div className="absolute left-[293.77px] top-[476.88px] h-[383.204px] w-[1332.722px] mix-blend-lighten">
          <div className="absolute inset-[-39.14%_-11.26%]">
            <img
              alt=""
              src="/assets/sections/advantages/ambient-glow-wide.svg"
              className="block size-full max-w-none"
            />
          </div>
        </div>
        <div className="absolute left-[319.51px] top-[542.7px] h-[251.312px] w-[1306.847px] mix-blend-plus-lighter">
          <div className="absolute inset-[-79.58%_-15.3%]">
            <img
              alt=""
              src="/assets/sections/advantages/ambient-glow-highlight.svg"
              className="block size-full max-w-none"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="section-container relative z-10 flex flex-col items-center gap-[48px] lg:gap-[60px]">
        <SectionHeading
          tag="The key Power"
          className="max-w-[885px]"
          title={
            <>
              Advantages of Using{' '}
              <span className="text-[#ff8a3d]">Our Top SMM Panels Services</span>
            </>
          }
          description={
            <p className="max-w-[760px]">
              Every order you place on our premium SMM panel comes backed by quality delivery,
              competitive pricing, and support that keeps your campaigns running without
              interruption.
            </p>
          }
        />

        {/* 9-Card Grid */}
        <div
          className="grid w-full grid-cols-1 gap-[24px] md:grid-cols-2 lg:grid-cols-3 lg:gap-[31px]"
          data-node-id="1:10918"
        >
          {ADVANTAGE_CARDS.map((card) => {
            const isTopGlow = card.variant === 'top-glow';

            // Figma sRGB background gradients & vertical border gradients
            const borderGradient = isTopGlow
              ? 'linear-gradient(180deg, rgba(35, 31, 32, 0.9) 0%, rgba(143, 84, 46, 0.48) 55%, rgba(255, 138, 61, 0.9) 100%)'
              : 'linear-gradient(180deg, rgba(255, 138, 61, 0.65) 0%, rgba(143, 84, 46, 0.35) 100%)';

            const bgGradient = isTopGlow
              ? 'linear-gradient(0deg, #010101 20.388%, #FF8A3D 291.26%)'
              : 'linear-gradient(180deg, #010101 20.025%, #FF8A3D 293.36%)';

            return (
              <div
                key={card.title}
                className={`rounded-[20px] p-[1px] transition-transform duration-200 hover:-translate-y-1 ${card.minHeightClass ?? ''
                  }`}
                style={{ background: borderGradient }}
              >
                <div
                  className="flex h-full w-full flex-col items-start rounded-[19px] p-[28px] sm:p-[32px]"
                  style={{ backgroundImage: bgGradient }}
                >
                  <div className="flex w-full flex-col items-start gap-[28px] sm:gap-[32px]">
                    {/* 80x80 Translucent Icon Container with vertical highlight border gradient */}
                    <div className="advantage-icon-box flex size-[80px] shrink-0 items-center justify-center overflow-hidden rounded-[12px]">
                      {card.renderIcon()}
                    </div>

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

        {/* Bottom CTA */}
        <GlowButton showArrow onClick={onBuyNow} className="px-[28px]">
          Buy Now
        </GlowButton>
      </div>
    </section>
  );
}
