import { GlowButton, OutlineButton, SectionTag } from './ui/Shared';

interface HeroSectionProps {
  onOpenSignIn: () => void;
  onOpenSignUp: () => void;
}

const HERO_SOCIAL_ICONS = [
  {
    name: 'Facebook',
    src: '/assets/sections/hero/facebook.webp',
    posClass: 'left-[25.21%] right-[63.84%] aspect-[234/234]',
  },
  {
    name: 'Instagram',
    src: '/assets/sections/hero/instagram.webp',
    posClass: 'left-[36.16%] right-[53.01%] aspect-[230/234]',
  },
  {
    name: 'LinkedIn',
    src: '/assets/sections/hero/linkedin.webp',
    posClass: 'left-[46.99%] right-[42.05%] aspect-[234/234]',
  },
  {
    name: 'Spotify',
    src: '/assets/sections/hero/spotify.webp',
    posClass: 'left-[57.95%] right-[30.96%] aspect-[234/231]',
  },
  {
    name: 'Telegram',
    src: '/assets/sections/hero/telegram.webp',
    posClass: 'left-[69.04%] right-[20.14%] aspect-[230/234]',
  },
  {
    name: 'TikTok',
    src: '/assets/sections/hero/tiktok.webp',
    posClass: 'left-[79.86%] right-[9.32%] aspect-[230/234]',
  },
];

export function HeroSection({ onOpenSignIn, onOpenSignUp }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden pt-[88px] lg:min-h-[960px]"
      data-node-id="1:9524"
    >
      {/* Background Mask Group (Globe + Vertical Glass Pillars + Orange Radial Glow) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[960px] overflow-hidden"
        data-node-id="1:9525"
      >
        <div
          className="absolute left-1/2 top-0 h-[960px] w-[1920px] -translate-x-1/2"
          data-node-id="1:9526"
        >
          <img
            alt=""
            src="/assets/shared/backgrounds/world-map.svg"
            className="block size-full max-w-none"
          />
        </div>
      </div>

      {/* Main Content Container */}
      <div
        className="section-container relative z-10 flex flex-col items-center justify-between gap-[32px] py-[40px] lg:flex-row lg:gap-[16px] lg:py-[8px]"
        data-node-id="1:9540"
      >
        {/* Left Column: Headline, Subtext, CTAs */}
        <div
          className="flex w-full max-w-[654px] flex-col items-start gap-[36px] lg:gap-[48px]"
          data-node-id="1:9541"
        >
          <div className="flex w-full flex-col items-start gap-[16px]" data-node-id="1:9542">
            <div className="flex w-full flex-col items-start gap-[8px]" data-node-id="1:9543">
              <SectionTag>World&apos;s #1 SMM PANEL</SectionTag>

              <h1
                className="font-poetsen text-[36px] leading-[1.2] font-normal text-[#f7f2f2] sm:text-[42px] lg:text-[48px]"
                data-node-id="1:9546"
              >
                World&apos;s Best and{' '}
                <span className="text-[#ff8a3d]">Cheapest SMM Panel</span> Services Provider
              </h1>
            </div>

            <div
              className="flex max-w-[577px] flex-col gap-[8px] font-geist text-[15px] font-medium leading-[1.6] text-[#d2d2d2] sm:text-[16px]"
              data-node-id="1:9547"
            >
              <p data-node-id="1:9548">
                4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting at $0.01/1K. Orders begin in 1 minute.
              </p>
              <p data-node-id="1:9549">
                Special Offer: Deposit $100 and get a 5% Bonus instantly.
              </p>
            </div>
          </div>

          <div
            className="flex flex-wrap items-center gap-[12px]"
            data-node-id="1:9575"
          >
            <GlowButton
              iconSrc="/assets/shared/icons/account-action.svg"
              onClick={onOpenSignIn}
              className="w-[206px]"
            >
              Sign In
            </GlowButton>

            <OutlineButton
              onClick={onOpenSignUp}
              className="w-[200px]"
            >
              Create An Account
            </OutlineButton>
          </div>
        </div>

        {/* Right Column: Layered 3D Hero Illustration + Floating Brand & Social Dock */}
        <div className="relative flex w-full max-w-[730px] justify-center lg:shrink-0">
          <div
            className="relative h-[420px] w-full max-w-[730px] sm:h-[580px] lg:h-[754px]"
          >
            <div
              className="absolute left-1/2 top-0 h-[754px] w-[730px] origin-top -translate-x-1/2 scale-[0.52] sm:scale-[0.76] lg:scale-100"
              data-node-id="1:12525"
            >
              {/* Layered Character, Sphere, Whiteboard, Growth Graph */}
              <div className="absolute left-0 top-0 h-[714px] w-[795px]" data-node-id="1:12526">
                {/* Glowing Sphere & Texture */}
                <div className="absolute left-[164px] top-[197px] size-[517px]" data-node-id="1:12527">
                  <div className="absolute left-[3px] top-[3px] size-[510.914px]" data-node-id="1:12528">
                    <div className="absolute inset-[-15.46%]">
                      <img
                        alt=""
                        src="/assets/sections/hero/sphere-glow.svg"
                        className="block size-full max-w-none"
                      />
                    </div>
                  </div>
                  <div
                    className="absolute left-0 top-0 size-[517px]"
                    data-node-id="1:12529"
                  >
                    <img
                      alt=""
                      src="/assets/sections/hero/sphere-texture.webp"
                      className="pointer-events-none absolute inset-0 size-full max-w-none object-bottom"
                    />
                  </div>
                </div>

                {/* Masked lower character inside circle */}
                <div
                  className="absolute left-[182px] top-0 h-[765px] w-[510px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-18px_197px] mask-size-[517px_517px]"
                  style={{ maskImage: 'url("/assets/sections/hero/specialist-mask.svg")' }}
                  data-node-id="1:12532"
                >
                  <img
                    alt="Inforisen growth specialist"
                    src="/assets/shared/illustrations/smm-specialist.webp"
                    className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
                  />
                </div>

                {/* Rotated Analytics Whiteboard */}
                <div
                  className="absolute left-0 top-[399px] flex h-[248.372px] w-[323.431px] items-center justify-center"
                  data-node-id="1:12533"
                >
                  <div className="flex-none rotate-[-13.88deg]">
                    <div className="relative h-[184.821px] w-[287.499px]">
                      <div className="pointer-events-none absolute inset-0 overflow-hidden">
                        <img
                          alt="Analytics dashboard card"
                          src="/assets/sections/hero/analytics-dashboard.webp"
                          className="absolute left-[-13.84%] top-[-13.91%] h-[123.65%] w-[133.93%] max-w-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Upper character head & torso */}
                <div className="absolute left-[182px] top-0 h-[601px] w-[510px]" data-node-id="1:12534">
                  <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <img
                      alt=""
                      src="/assets/shared/illustrations/smm-specialist.webp"
                      className="absolute left-0 top-0 h-[127.29%] w-full max-w-none"
                    />
                  </div>
                </div>

                {/* 3D Orange Bar Graph with Upward Arrow */}
                <div
                  className="absolute left-[292px] top-[211px] size-[503px]"
                  data-node-id="1:12535"
                >
                  <img
                    alt="3D growth chart"
                    src="/assets/sections/hero/growth-chart.webp"
                    className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
                  />
                </div>
              </div>

              {/* Glass Social Icons Dock */}
              <div data-node-id="1:12536">
                <div
                  className="absolute left-[152px] top-[626px] h-[128px] w-[542px] rounded-[20px] border border-white/10 bg-[#ffffff0a] backdrop-blur-md"
                  data-node-id="1:12537"
                />
                {HERO_SOCIAL_ICONS.map((icon) => (
                  <div
                    key={icon.name}
                    className={`absolute top-[calc(50%+313px)] -translate-y-1/2 transition-transform duration-200 hover:-translate-y-[58%] ${icon.posClass}`}
                  >
                    <img
                      alt={icon.name}
                      src={icon.src}
                      className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
                    />
                  </div>
                ))}
              </div>

              {/* Floating Inforisen Glass Pill */}
              <div data-node-id="1:12544">
                <div
                  className="absolute left-[calc(50%+57.5px)] top-[calc(50%+237px)] h-[72px] w-[301px] -translate-x-1/2 -translate-y-1/2 bg-[#ff8a3d] opacity-20 blur-[10px]"
                  data-node-id="1:12545"
                />
                <div
                  className="absolute left-[274px] top-[578px] flex w-[319px] flex-col items-center justify-center rounded-[20px] border border-white/10 bg-[#ffffff0a] px-[28px] py-[20px] backdrop-blur-md"
                  data-node-id="1:12546"
                >
                  <p
                    className="font-inter text-[28px] font-bold leading-none tracking-[0.56px] text-[#f7f2f2]"
                    data-node-id="1:12553"
                  >
                    Inforisen
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
