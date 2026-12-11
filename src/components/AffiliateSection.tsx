import { GlowButton, SectionHeading } from './ui/Shared';

interface AffiliateSectionProps {
  onOpenSignUp: () => void;
}

export function AffiliateSection({ onOpenSignUp }: AffiliateSectionProps) {
  return (
    <section
      id="affiliate"
      className="relative w-full overflow-hidden bg-black py-[64px] lg:min-h-[674px] lg:py-[44px]"
      data-node-id="1:11215"
    >
      {/* Background Grid & Diagonal Orange Light Beams */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[calc(50%-0.14px)] top-[-472px] h-[1124px] w-[1920px] -translate-x-1/2"
        data-node-id="1:11216"
      >
        <div className="absolute left-[calc(50%+56.86px)] top-[472.7px] h-[651.303px] w-[1285.723px] -translate-x-1/2">
          <img
            alt=""
            src="/assets/sections/affiliate/light-beams.svg"
            className="block size-full max-w-none"
          />
        </div>
        <div className="absolute left-[calc(50%+702.86px)] top-[341px] flex h-[764.919px] w-[467.714px] -translate-x-1/2 items-center justify-center">
          <div className="rotate-[25.32deg]">
            <div className="h-[774.823px] w-[150.866px] bg-gradient-to-b from-[#ff8a3d3d] to-[#ff8a3d00] blur-[40px]" />
          </div>
        </div>
        <div className="absolute left-[calc(50%+577.84px)] top-[268px] flex h-[783.093px] w-[405.678px] -translate-x-1/2 items-center justify-center">
          <div className="rotate-[25.32deg]">
            <div className="h-[842.55px] w-[50.199px] bg-gradient-to-b from-[#ff8a3d47] to-[#ff8a3d00] blur-[20px]" />
          </div>
        </div>
        <div className="absolute left-[calc(50%+439.41px)] top-[191.61px] flex h-[824.316px] w-[492.818px] -translate-x-1/2 items-center justify-center">
          <div className="rotate-[25.32deg]">
            <div className="h-[842.55px] w-[146.598px] bg-gradient-to-b from-[#ff8a3d3d] to-[#ff8a3d00] blur-[40px]" />
          </div>
        </div>
        <div className="absolute left-[calc(50%+99.44px)] top-[225px] flex h-[895.303px] w-[642.875px] -translate-x-1/2 items-center justify-center">
          <div className="rotate-[25.32deg]">
            <div
              className="h-[842.55px] w-[312.598px] blur-[60px]"
              style={{
                backgroundImage:
                  'linear-gradient(187.04deg, rgba(255, 138, 61, 0.14) 3.9928%, rgba(255, 138, 61, 0) 96.007%)',
              }}
            />
          </div>
        </div>
        <div className="absolute left-[calc(50%-154.53px)] top-0 flex h-[1119.739px] w-[647.024px] -translate-x-1/2 items-center justify-center">
          <div className="rotate-[25.32deg]">
            <div className="h-[1159.619px] w-[167.193px] bg-gradient-to-b from-[#ff8a3d42] to-[#ff8a3d00] blur-[50px]" />
          </div>
        </div>
        <div className="absolute left-[calc(50%-451.4px)] top-[315.78px] flex h-[798.006px] w-[437.203px] -translate-x-1/2 items-center justify-center">
          <div className="rotate-[25.32deg]">
            <div className="h-[842.55px] w-[85.073px] bg-gradient-to-b from-[#ff8a3d33] to-[#ff8a3d00] blur-[40px]" />
          </div>
        </div>
      </div>

      {/* Content Container */}
      <div className="section-container relative z-10 flex flex-col items-center justify-between gap-[48px] lg:flex-row lg:gap-[64px]">
        {/* Left Copy + CTA */}
        <div
          className="flex w-full max-w-[520px] flex-col items-start gap-[32px]"
          data-node-id="1:11227"
        >
          <SectionHeading
            align="left"
            tag="Affiliate & Child Panel"
            title={
              <span className="capitalize">
                <span className="text-white">Want to Earn Money with</span>{' '}
                <span className="text-[#ff8a3d]">Affiliate</span>
                <span className="block text-[#ff8a3d]">&amp; Child Panel in Bangladesh?</span>
              </span>
            }
            description={
              <div className="flex flex-col gap-[8px]">
                <p>
                  If you&apos;re interested in partnering with us and starting to earn through our
                  Affiliate or Child Panel program, this is the perfect opportunity for you. We
                  provide high profit margins, a private child panel setup, and a super easy
                  earning system — even if you have no technical skills.
                </p>
                <p>Contact Us Now &amp; Start Earning Instantly (Limited Offer).</p>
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

        {/* Right Composite Artwork */}
        <div className="relative flex w-full max-w-[557px] shrink-0 justify-center">
          <div className="relative h-[340px] w-full max-w-[557px] sm:h-[460px] lg:h-[586px]">
            <div
              className="absolute left-1/2 top-0 h-[586px] w-[557px] origin-top -translate-x-1/2 scale-[0.58] sm:scale-[0.78] lg:scale-100"
              data-node-id="1:11252"
            >
              {/* Orange Rounded Square + Masked Lower Character */}
              <div className="absolute left-[calc(50%-3px)] top-[81px] -translate-x-1/2" data-node-id="1:11253">
                <div
                  className="size-[419px] rounded-[40px] shadow-[0px_8px_32px_0px_#ff6b0080] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[419px_419px]"
                  style={{
                    backgroundImage:
                      'linear-gradient(90deg, #d87f16 0%, #ff6b00 50.481%, #82330c 100%)',
                    maskImage: 'url("/assets/sections/affiliate/character-mask.svg")',
                  }}
                  data-node-id="1:11255"
                />
                <div
                  className="absolute left-[43px] top-[-81px] h-[500px] w-[333px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-43px_81px] mask-size-[419px_419px]"
                  style={{ maskImage: 'url("/assets/sections/affiliate/character-mask.svg")' }}
                  data-node-id="1:11256"
                >
                  <img
                    alt=""
                    src="/assets/shared/illustrations/smm-specialist.webp"
                    className="pointer-events-none absolute left-0 top-0 h-[100.05%] w-full max-w-none"
                  />
                </div>
              </div>

              {/* Upper Character */}
              <div
                className="pointer-events-none absolute left-[109px] top-0 h-[500px] w-[333px] overflow-hidden"
                data-node-id="1:11257"
              >
                <img
                  alt="Affiliate partner"
                  src="/assets/shared/illustrations/smm-specialist.webp"
                  className="absolute left-0 top-0 h-[100.05%] w-full max-w-none"
                />
              </div>

              {/* 3D Panel Control Device */}
              <div
                className="absolute left-[-16px] top-[304px] size-[264px]"
                data-node-id="1:11258"
              >
                <img
                  alt="Child panel interface"
                  src="/assets/sections/affiliate/control-device.webp"
                  className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
                />
              </div>

              {/* 3D Network Connection Icon */}
              <div
                className="absolute left-[314px] top-[27px] flex size-[223px] items-center justify-center"
                data-node-id="1:11259"
              >
                <div className="-scale-y-100 rotate-180">
                  <div className="relative size-[223px]">
                    <img
                      alt="Affiliate network"
                      src="/assets/sections/affiliate/network-connection.webp"
                      className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
