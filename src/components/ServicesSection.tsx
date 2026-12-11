import { useState } from 'react';
import { GlowButton, GlowDivider, SectionHeading } from './ui/Shared';

interface PlatformService {
  id: string;
  name: string;
  row: 1 | 2;
  iconType: 'standard' | 'facebook' | 'traffic' | 'shopee';
  iconSrc: string;
  title: string;
  description: string;
  ctaLabel: string;
  badgeSrc?: string;
}

const PLATFORM_SERVICES: PlatformService[] = [
  {
    id: 'facebook',
    name: 'Facebook',
    row: 1,
    iconType: 'facebook',
    iconSrc: '/assets/shared/platforms/facebook.webp',
    badgeSrc: '/assets/sections/services/facebook-badge.webp',
    title: 'Best SMM Panel for Facebook',
    description:
      "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.",
    ctaLabel: 'Our Facebook Service',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    row: 1,
    iconType: 'standard',
    iconSrc: '/assets/shared/platforms/instagram.webp',
    title: 'Best SMM Panel for Instagram',
    description:
      'Grow your Instagram profile with real-looking followers, story views, reels plays, and targeted post likes. Built for creators, brands, and resellers looking for fast delivery, low drop rates, and consistent campaign performance.',
    ctaLabel: 'Our Instagram Service',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    row: 1,
    iconType: 'standard',
    iconSrc: '/assets/sections/services/youtube.webp',
    title: 'Best SMM Panel for YouTube',
    description:
      'Boost your YouTube channel visibility with high-retention video views, watch hours, subscribers, and engagement signals. Scale new uploads faster with gradual drip-feed delivery that supports organic discovery.',
    ctaLabel: 'Our YouTube Service',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    row: 1,
    iconType: 'standard',
    iconSrc: '/assets/shared/platforms/linkedin.webp',
    title: 'Best SMM Panel for LinkedIn',
    description:
      'Strengthen your professional brand and company pages on LinkedIn with credible connections, followers, and post engagement tailored for B2B marketers, founders, and recruiting agencies.',
    ctaLabel: 'Our LinkedIn Service',
  },
  {
    id: 'twitter',
    name: 'X (Twitter)',
    row: 1,
    iconType: 'standard',
    iconSrc: '/assets/shared/platforms/x.webp',
    title: 'Best SMM Panel for X (Twitter)',
    description:
      'Amplify reach on X (Twitter) with instant followers, reposts, impressions, and likes. Ideal for Web3 communities, news creators, and brands running time-sensitive launches.',
    ctaLabel: 'Our X (Twitter) Service',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    row: 1,
    iconType: 'standard',
    iconSrc: '/assets/shared/platforms/tiktok.webp',
    title: 'Best SMM Panel for TikTok',
    description:
      'Jumpstart viral momentum on TikTok with high-speed video views, followers, saves, and shares starting at wholesale rates. Orders begin within minutes with live dashboard tracking.',
    ctaLabel: 'Our TikTok Service',
  },
  {
    id: 'telegram',
    name: 'Telegram',
    row: 2,
    iconType: 'standard',
    iconSrc: '/assets/shared/platforms/telegram.webp',
    title: 'Best SMM Panel for Telegram',
    description:
      'Scale Telegram channels and community groups with active member additions, post views, and reactions. Reliable refill-backed packages built for community managers and resellers.',
    ctaLabel: 'Our Telegram Service',
  },
  {
    id: 'spotify',
    name: 'Spotify',
    row: 2,
    iconType: 'standard',
    iconSrc: '/assets/sections/services/spotify.webp',
    title: 'Best SMM Panel for Spotify',
    description:
      'Promote tracks, albums, and podcasts with geo-targeted Spotify streams, monthly listeners, and playlist followers designed to give independent artists stronger momentum.',
    ctaLabel: 'Our Spotify Service',
  },
  {
    id: 'soundcloud',
    name: 'Sound Cloud',
    row: 2,
    iconType: 'standard',
    iconSrc: '/assets/sections/services/soundcloud.webp',
    title: 'Best SMM Panel for Sound Cloud',
    description:
      'Increase SoundCloud plays, reposts, likes, and followers smoothly across releases. Transparent speed estimates and wholesale pricing help labels and artists maximize every drop.',
    ctaLabel: 'Our Sound Cloud Service',
  },
  {
    id: 'threads',
    name: 'Threads',
    row: 2,
    iconType: 'standard',
    iconSrc: '/assets/sections/services/threads.webp',
    title: 'Best SMM Panel for Threads',
    description:
      'Build early authority on Threads with consistent followers, likes, and reposts that keep your brand active in trending conversations alongside your Instagram presence.',
    ctaLabel: 'Our Threads Service',
  },
  {
    id: 'discord',
    name: 'Discord',
    row: 2,
    iconType: 'standard',
    iconSrc: '/assets/sections/services/discord.webp',
    title: 'Best SMM Panel for Discord',
    description:
      'Grow your Discord server effortlessly with online and offline community members, server boosts, and invite campaigns tailored for gaming, SaaS, and creator hubs.',
    ctaLabel: 'Our Discord Service',
  },
  {
    id: 'traffic',
    name: 'Traffic',
    row: 2,
    iconType: 'traffic',
    iconSrc: '/assets/sections/services/website-traffic.webp',
    title: 'Best SMM Panel for Website Traffic',
    description:
      'Drive targeted global and country-specific visitor traffic to landing pages, blogs, and e-commerce stores with customizable sources and natural session pacing.',
    ctaLabel: 'Our Traffic Service',
  },
  {
    id: 'shopee',
    name: 'Shopee',
    row: 2,
    iconType: 'shopee',
    iconSrc: '/assets/sections/services/shopee.webp',
    title: 'Best SMM Panel for Shopee',
    description:
      'Boost store credibility on Shopee with shop followers, product likes, and engagement services that help your listings stand out in competitive marketplace searches.',
    ctaLabel: 'Our Shopee Service',
  },
];

function PlatformIcon({ service }: { service: PlatformService }) {
  if (service.iconType === 'traffic') {
    return (
      <div className="relative size-[24px] shrink-0">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            alt=""
            src={service.iconSrc}
            className="absolute left-[-12.5%] top-[-14.05%] size-[125%] max-w-none"
          />
        </div>
        <div className="absolute left-[6px] top-[7px] size-[12px] rounded-[6px] bg-[#d4d5d4]" />
        <div className="pointer-events-none absolute left-[6px] top-[6px] size-[12px] overflow-hidden">
          <img
            alt=""
            src="/assets/sections/services/traffic-marker.webp"
            className="absolute left-[-32.62%] top-[-15.94%] h-[125%] w-[165.34%] max-w-none"
          />
        </div>
      </div>
    );
  }

  if (service.iconType === 'shopee') {
    return (
      <div className="relative size-[24px] shrink-0">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            alt=""
            src={service.iconSrc}
            className="absolute left-[-10%] top-[-10%] size-[120%] max-w-none"
          />
        </div>
        <div className="pointer-events-none absolute left-[7px] top-[8px] size-[10px] overflow-hidden">
          <img
            alt=""
            src="/assets/sections/services/shopee-bag.webp"
            className="absolute left-[-21.53%] top-[-22.36%] size-[147.19%] max-w-none"
          />
        </div>
      </div>
    );
  }

  const cropClass =
    service.iconType === 'facebook'
      ? 'left-[-16.67%] top-[-16.67%] size-[133.33%]'
      : 'left-[-12.5%] top-[-12.5%] size-[125%]';

  return (
    <div className="relative size-[24px] shrink-0 overflow-hidden">
      <img alt="" src={service.iconSrc} className={`absolute max-w-none ${cropClass}`} />
    </div>
  );
}

interface ServicesSectionProps {
  onSelectAction?: () => void;
}

export function ServicesSection({ onSelectAction }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState<string>('facebook');
  const activeService =
    PLATFORM_SERVICES.find((s) => s.id === activeId) ?? PLATFORM_SERVICES[0];

  const row1 = PLATFORM_SERVICES.filter((s) => s.row === 1);
  const row2 = PLATFORM_SERVICES.filter((s) => s.row === 2);

  const renderTab = (service: PlatformService, widthClass: string) => {
    const isActive = service.id === activeService.id;
    return (
      <button
        key={service.id}
        type="button"
        onClick={() => setActiveId(service.id)}
        className={`relative flex h-[56px] cursor-pointer items-center justify-center gap-[8px] rounded-[12px] px-[20px] py-[12px] transition-all duration-200 ${widthClass} ${isActive
            ? 'btn-primary-glow border border-white'
            : 'warm-gradient-border hover:bg-[#ff8a3d]/[0.06]'
          }`}
      >
        {!isActive && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[12px] bg-top-left opacity-40 mix-blend-plus-lighter"
            style={{
              backgroundImage: 'url("/assets/shared/textures/button-highlight.webp")',
              backgroundSize: '307.2px 307.2px',
            }}
          />
        )}
        <span className="relative z-10">
          <PlatformIcon service={service} />
        </span>
        <span className="relative z-10 font-geist text-[16px] font-semibold leading-[1.5] text-[#f7f2f2] whitespace-nowrap">
          {service.name}
        </span>
      </button>
    );
  };

  return (
    <section
      id="services"
      className="relative w-full overflow-hidden py-[80px] lg:py-0"
      data-node-id="1:9696"
    >
      {/* Subtle Background Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        data-node-id="1:9697"
      >
        <div
          className="absolute left-1/2 top-0 h-[3252px] w-[4875.474px] -translate-x-1/2 opacity-20 mix-blend-luminosity mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[1477.737px_0px] mask-size-[1920px_1263px]"
          style={{ maskImage: 'url("/assets/sections/services/background-mask.svg")' }}
          data-node-id="1:9699"
        >
          <img
            alt=""
            src="/assets/sections/services/background-texture.webp"
            width={4875.474}
            height={3252}
            className="block size-full max-w-none"
          />
        </div>
      </div>

      <div className="section-container relative z-10 flex flex-col gap-[64px] lg:gap-[80px]">
        <GlowDivider />

        <div className="flex flex-col items-center gap-[48px] lg:gap-[60px]" data-node-id="1:9702">
          <SectionHeading
            tag="SMM Panel Services"
            className="max-w-[885px]"
            title={
              <>
                Our Affordable <span className="text-[#ff8a3d]">SMM Panel Services</span> for Your
                Brand Success
              </>
            }
            description={
              <p className="max-w-[800px]">
                Our social media marketing panel services cover every major platform at prices
                starting at $0.01. Resellers, creators, and businesses use our panel to grow their
                follower base, increase engagement, and drive conversions without overspending on
                social media marketing.
              </p>
            }
          />

          {/* Platform Tabs + Active Detail Card */}
          <div className="flex w-full flex-col gap-[36px] lg:gap-[48px]" data-node-id="1:9721">
            <div className="flex w-full flex-col gap-[16px]" data-node-id="1:9722">
              <div className="grid grid-cols-2 gap-[12px] sm:grid-cols-3 lg:flex lg:items-center lg:justify-between lg:gap-[16px]">
                {row1.map((s) => renderTab(s, 'lg:w-[220px]'))}
              </div>
              <div className="grid grid-cols-2 gap-[12px] sm:grid-cols-4 lg:flex lg:items-center lg:justify-between lg:gap-[16px]">
                {row2.map((s) => renderTab(s, 'lg:w-[186px]'))}
              </div>
            </div>

            {/* Active Platform Card */}
            <div
              className="warm-gradient-border relative flex min-h-[499px] w-full flex-col items-center overflow-hidden rounded-[20px] p-6 sm:p-8 lg:flex-row lg:gap-[48px] lg:px-[40px] lg:py-[4px]"
              data-node-id="1:9769"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[20px] bg-top-left opacity-40 mix-blend-plus-lighter"
                style={{
                  backgroundImage: 'url("/assets/shared/textures/button-highlight.webp")',
                  backgroundSize: '307.2px 307.2px',
                }}
              />

              {/* Left Composite Artwork */}
              <div className="relative flex w-full max-w-[580px] shrink-0 justify-center">
                <div className="relative h-[300px] w-full max-w-[580px] sm:h-[400px] lg:h-[488px]">
                  <div
                    className="absolute left-1/2 top-0 h-[488px] w-[580px] origin-top -translate-x-1/2 scale-[0.58] sm:scale-[0.8] lg:scale-100"
                    data-node-id="1:9772"
                  >
                    {/* Orange Subtract backdrop */}
                    <div
                      className="absolute left-[100.82px] top-[161px] h-[306px] w-[440px]"
                      data-node-id="1:9774"
                    >
                      <img
                        alt=""
                        src="/assets/sections/services/orange-backdrop.svg"
                        className="block size-full max-w-none"
                      />
                    </div>

                    {/* Masked Character + Rocket inside orange shape */}
                    <div
                      className="absolute left-[101px] top-[161px]"
                      data-node-id="1:9777"
                    >
                      <div
                        className="absolute left-[186.5px] top-[-161px] flex h-[488px] w-[325px] -translate-x-1/2 items-center justify-center"
                      >
                        <div className="-scale-y-100 rotate-180">
                          <div
                            className="relative h-[488px] w-[325px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-24px_161px] mask-size-[440px_306px]"
                            style={{ maskImage: 'url("/assets/sections/services/artwork-mask.svg")' }}
                          >
                            <img
                              alt=""
                              src="/assets/sections/services/service-specialist.webp"
                              className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="absolute left-[318px] top-[124px] flex size-[203.652px] items-center justify-center">
                        <div className="rotate-[1.06deg]">
                          <div
                            className="relative size-[200px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-318px_-124px] mask-size-[440px_306px]"
                            style={{ maskImage: 'url("/assets/sections/services/artwork-mask.svg")' }}
                          >
                            <img
                              alt=""
                              src="/assets/sections/services/rocket.webp"
                              className="absolute left-[-4.86%] top-[-4.11%] size-[109.59%] max-w-none"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 3D Social Heart */}
                    <div
                      className="absolute left-[2.01px] top-[52.19px] flex size-[246.615px] items-center justify-center"
                      data-node-id="1:9782"
                    >
                      <div className="rotate-[-29.46deg]">
                        <div className="relative size-[181px]">
                          <img
                            alt=""
                            src="/assets/sections/services/social-heart.webp"
                            className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
                          />
                        </div>
                      </div>
                    </div>

                    {/* 3D Target with Arrow */}
                    <div
                      className="absolute left-[-37px] top-[262px] flex size-[297px] items-center justify-center"
                      data-node-id="1:9783"
                    >
                      <div className="-scale-y-100 rotate-180">
                        <div className="relative size-[297px]">
                          <img
                            alt=""
                            src="/assets/sections/services/target-arrow.webp"
                            className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Platform 3D Badge (Facebook native 3D badge or selected platform icon) */}
                    <div
                      className="absolute left-[373.82px] top-[71px] flex h-[202px] w-[199px] items-center justify-center"
                      data-node-id="1:9784"
                    >
                      {activeService.badgeSrc ? (
                        <img
                          alt={activeService.name}
                          src={activeService.badgeSrc}
                          className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
                        />
                      ) : (
                        <div className="flex size-[156px] items-center justify-center rounded-full border border-[#ff8a3d]/50 bg-[#231f20]/90 p-7 shadow-[0_20px_50px_rgba(255,138,61,0.35)]">
                          <img
                            alt={activeService.name}
                            src={activeService.iconSrc}
                            className="size-full object-contain"
                          />
                        </div>
                      )}
                    </div>

                    {/* Upper Laptop Character */}
                    <div
                      className="absolute left-[calc(50%-2.5px)] top-0 flex h-[467px] w-[325px] -translate-x-1/2 items-center justify-center"
                      data-node-id="1:9785"
                    >
                      <div className="-scale-y-100 rotate-180">
                        <div className="relative h-[467px] w-[325px]">
                          <div className="pointer-events-none absolute inset-0 overflow-hidden">
                            <img
                              alt="SMM panel service specialist"
                              src="/assets/sections/services/service-specialist.webp"
                              className="absolute left-[-0.05%] top-0 h-[104.5%] w-[100.1%] max-w-none"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 3D Rocket */}
                    <div
                      className="absolute left-[419px] top-[285px] flex size-[203.652px] items-center justify-center"
                      data-node-id="1:9786"
                    >
                      <div className="rotate-[1.06deg]">
                        <div className="relative size-[200px]">
                          <img
                            alt=""
                            src="/assets/sections/services/rocket.webp"
                            className="absolute left-[-4.86%] top-[-4.11%] size-[109.59%] max-w-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Content */}
              <div
                className="relative z-10 flex w-full max-w-[600px] flex-col items-start gap-[24px] py-4 lg:gap-[32px]"
                data-node-id="1:9787"
              >
                <div className="flex flex-col gap-[12px]">
                  <h3
                    className="font-geist text-[22px] font-semibold leading-[1.5] text-[#ff8a3d] sm:text-[24px]"
                    data-node-id="1:9789"
                  >
                    {activeService.title}
                  </h3>
                  <p
                    className="font-geist text-[15px] font-medium leading-[1.5] text-[#d2d2d2] sm:text-[16px]"
                    data-node-id="1:9790"
                  >
                    {activeService.description}
                  </p>
                </div>

                <GlowButton
                  showArrow
                  onClick={onSelectAction}
                  className="px-[28px]"
                >
                  {activeService.ctaLabel}
                </GlowButton>
              </div>
            </div>
          </div>

          <GlowButton
            showArrow
            onClick={onSelectAction}
            className="px-[28px]"
          >
            View More Services &amp; Prices
          </GlowButton>
        </div>

        <GlowDivider />
      </div>
    </section>
  );
}
