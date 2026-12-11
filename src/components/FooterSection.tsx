interface FooterSectionProps {
  onOpenSignUp: () => void;
}

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: '#home',
    src: '/assets/shared/platforms/facebook.webp',
    imgClass: 'left-[-16.67%] top-[-16.67%] size-[133.33%]',
  },
  {
    name: 'Instagram',
    href: '#home',
    src: '/assets/shared/platforms/instagram.webp',
    imgClass: 'left-[-12.5%] top-[-12.5%] size-[125%]',
  },
  {
    name: 'LinkedIn',
    href: '#home',
    src: '/assets/shared/platforms/linkedin.webp',
    imgClass: 'left-[-12.5%] top-[-12.5%] size-[125%]',
  },
  {
    name: 'X (Twitter)',
    href: '#home',
    src: '/assets/shared/platforms/x.webp',
    imgClass: 'left-[-12.5%] top-[-12.5%] size-[125%]',
  },
  {
    name: 'TikTok',
    href: '#home',
    src: '/assets/shared/platforms/tiktok.webp',
    imgClass: 'left-[-12.5%] top-[-12.5%] size-[125%]',
  },
  {
    name: 'Telegram',
    href: '#home',
    src: '/assets/shared/platforms/telegram.webp',
    imgClass: 'left-[-12.5%] top-[-12.5%] size-[125%]',
  },
];

const OUR_SERVICES_LINKS = [
  'Facebook SMM Panel',
  'Youtube SMM Channel',
  'TikTok SMM Channel',
  'X(Twitter) SMM Channel',
  'Telegram SMM Channel',
  'Spotify SMM Channel',
];

const SERVICE_AREA_LINKS = [
  'SMM Panel BD',
  'SMM Panel UK',
  'SMM Panel India',
  'SMM Panel Indonesia',
  'SMM Panel Thailand',
  'SMM Panel Pakistan',
];

export function FooterSection({ onOpenSignUp }: FooterSectionProps) {
  return (
    <footer
      id="contact"
      className="relative w-full overflow-hidden pt-[80px] lg:pt-[120px]"
      data-node-id="1:12369"
    >
      {/* Warm Bottom-Center Flare & Ambient Glow matching Figma 1:12370 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        data-node-id="1:12370"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(ellipse clamp(340px, 75vw, 1500px) 62% at 50% 78%, rgba(255, 138, 61, 0.24) 0%, rgba(131, 71, 38, 0.16) 44%, rgba(37, 20, 21, 0.08) 72%, rgba(0, 0, 0, 0) 96%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[240px] sm:h-[340px] lg:h-[440px]"
          style={{
            backgroundImage:
              'radial-gradient(ellipse clamp(220px, 44vw, 760px) 68% at 50% 100%, rgba(255, 255, 255, 1) 0%, rgba(255, 235, 212, 0.94) 24%, rgba(255, 187, 137, 0.7) 48%, rgba(255, 138, 61, 0.4) 72%, rgba(131, 71, 38, 0.16) 88%, rgba(0, 0, 0, 0) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 flex w-full flex-col items-center gap-[72px] lg:gap-[120px]">
        {/* Main Footer Links & Brand Info Container */}
        <div
          className="section-container flex flex-col items-start gap-[40px] lg:gap-[48px]"
          data-node-id="1:12375"
        >
          {/* Top Brand + Social Media Row */}
          <div
            className="flex w-full flex-col items-start justify-between gap-[24px] border-b border-[#fdf5a6]/35 pb-[28px] lg:min-h-[147px] lg:flex-row lg:items-center lg:pb-[24px]"
            data-node-id="1:12376"
          >
            <div className="flex flex-col items-start gap-[16px]" data-node-id="1:12377">
              <a href="#home" className="relative block h-[42px] w-[240px] sm:h-[48px] sm:w-[275.394px]">
                <img
                  alt="Inforisen"
                  src="/assets/shared/brand/logo.svg"
                  className="block size-full max-w-none object-contain object-left"
                />
              </a>
              <p className="max-w-[480px] font-geist text-[14px] font-normal leading-[1.5] text-[#d2d2d2]">
                We are the World&apos;s best and cheapest wholesale SMM Panel services provider. All
                of our panels are cost-effective and genuine, with no bots or fake content.
              </p>
            </div>

            <div className="flex flex-col items-start justify-center gap-[12px]" data-node-id="1:12400">
              <p className="font-geist text-[18px] font-normal leading-[24px] text-[#ff8a3d]">
                Follow Us On Social Media
              </p>
              <div className="flex flex-wrap items-center gap-[8px]" data-node-id="1:12402">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className="warm-gradient-border relative flex size-[40px] items-center justify-center rounded-[8px] bg-[#231f20] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#2d2729]"
                  >
                    <div className="relative size-[20px] overflow-hidden">
                      <img
                        alt=""
                        src={social.src}
                        className={`pointer-events-none absolute max-w-none ${social.imgClass}`}
                      />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* 5-Column Directory Grid */}
          <div
            className="grid w-full grid-cols-1 gap-[36px] sm:grid-cols-2 md:grid-cols-3 lg:flex lg:items-start lg:justify-between lg:gap-[24px]"
            data-node-id="1:12415"
          >
            {/* Address & Email */}
            <div className="flex w-full max-w-[254px] flex-col items-start gap-[20px]">
              <div className="flex flex-col gap-[12px]">
                <h3 className="font-geist text-[18px] font-semibold leading-[1.5] text-[#ff8a3d]">
                  Address
                </h3>
                <p className="font-geist text-[16px] font-normal leading-[1.5] text-[#d2d2d2]">
                  Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh
                </p>
              </div>
              <div className="flex flex-col gap-[12px]">
                <h3 className="font-geist text-[18px] font-semibold leading-[1.5] text-[#ff8a3d]">
                  Email
                </h3>
                <a
                  href="mailto:info@dummy.com"
                  className="font-geist text-[16px] font-normal leading-[1.5] text-[#d2d2d2] transition-colors hover:text-[#ff8a3d]"
                >
                  info@dummy.com
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="flex flex-col items-start gap-[24px]">
              <h3 className="font-geist text-[18px] font-semibold leading-[1.5] text-[#ff8a3d]">
                Quick Links
              </h3>
              <ul className="flex flex-col gap-[14px] font-geist text-[16px] font-normal leading-[1.5] text-[#d2d2d2]">
                <li>
                  <a href="#home" className="transition-colors hover:text-[#ff8a3d]">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-[#ff8a3d]">
                    Services
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenSignUp}
                    className="cursor-pointer transition-colors hover:text-[#ff8a3d]"
                  >
                    Sign Up
                  </button>
                </li>
              </ul>
            </div>

            {/* Help */}
            <div className="flex flex-col items-start gap-[24px]">
              <h3 className="font-geist text-[18px] font-semibold leading-[1.5] text-[#ff8a3d]">
                Help
              </h3>
              <ul className="flex flex-col gap-[14px] font-geist text-[16px] font-normal leading-[1.5] text-[#d2d2d2]">
                <li>
                  <a href="#features" className="transition-colors hover:text-[#ff8a3d]">
                    API
                  </a>
                </li>
                <li>
                  <a href="#payment-methods" className="transition-colors hover:text-[#ff8a3d]">
                    Payment Method
                  </a>
                </li>
                <li>
                  <a href="#blogs" className="transition-colors hover:text-[#ff8a3d]">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#how-to-use" className="transition-colors hover:text-[#ff8a3d]">
                    Tutorial Video
                  </a>
                </li>
              </ul>
            </div>

            {/* Our Services */}
            <div className="flex flex-col items-start gap-[24px]">
              <h3 className="font-geist text-[18px] font-semibold leading-[1.5] text-[#ff8a3d]">
                Our Services
              </h3>
              <ul className="flex flex-col gap-[14px] font-geist text-[16px] font-normal leading-[1.5] text-[#d2d2d2]">
                {OUR_SERVICES_LINKS.map((item) => (
                  <li key={item}>
                    <a href="#services" className="transition-colors hover:text-[#ff8a3d]">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Service Area */}
            <div className="flex flex-col items-start gap-[24px]">
              <h3 className="font-geist text-[18px] font-semibold leading-[1.5] text-[#ff8a3d]">
                Service Area
              </h3>
              <ul className="flex flex-col gap-[14px] font-geist text-[16px] font-normal leading-[1.5] text-[#d2d2d2]">
                {SERVICE_AREA_LINKS.map((item) => (
                  <li key={item}>
                    <a href="#countries" className="transition-colors hover:text-[#ff8a3d]">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Copyright Bottom Bar */}
          <div
            className="flex w-full flex-col items-start justify-between gap-4 font-geist text-[14px] font-normal leading-[1.5] text-[#f7f2f2] lg:flex-row lg:items-center"
            data-node-id="1:12461"
          >
            <p>
              © Copyright 2026 inforisen | Owned and Operated by IT ORM | Trade License
              (TRAD/CHTG/001212/2025)
            </p>
            <div className="flex items-center gap-[20px]">
              <a href="#faq" className="transition-colors hover:text-[#ff8a3d]">
                Privacy Policy
              </a>
              <a href="#faq" className="transition-colors hover:text-[#ff8a3d]">
                Terms &amp; Conditions
              </a>
            </div>
          </div>
        </div>

        {/* Giant Outlined Wordmark + Frosted Horizontal Glass Overlay matching Figma 1:12466 */}
        <div
          className="relative flex w-full flex-col items-center overflow-hidden"
          data-node-id="1:12466"
        >
          <div className="relative mx-auto w-[92%] max-w-[1095px] aspect-[1094.92/190.84]">
            <img
              alt=""
              src="/assets/shared/brand/wordmark-outline.svg"
              className="block size-full max-w-none"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none relative z-10 -mt-[22px] flex w-full flex-col sm:-mt-[44px] lg:-mt-[67px]"
            data-node-id="1:12468"
          >
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="relative h-[22px] w-full border-t border-white/25 bg-black/35 backdrop-blur-[3px] shadow-[inset_0px_3px_4px_0px_rgba(255,255,255,0.16)] sm:h-[30px] lg:h-[40px]"
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
