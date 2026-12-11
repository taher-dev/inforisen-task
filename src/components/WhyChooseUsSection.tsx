import { SectionHeading } from './ui/Shared';

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="relative w-full overflow-hidden py-[80px]"
      data-node-id="1:11260"
    >
      {/* Background Radial Starburst Glow — covers full section height & width on all devices */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-20"
        data-node-id="1:11261"
      >
        <div className="absolute left-1/2 top-1/2 size-[max(140vw,2246px)] -translate-x-1/2 -translate-y-1/2">
          <img
            alt=""
            src="/assets/sections/why-choose-us/starburst-glow.svg"
            className="block size-full max-w-none"
          />
        </div>
      </div>

      {/* Content */}
      <div className="section-container relative z-10 flex flex-col items-center gap-[48px] lg:gap-[60px]">
        <SectionHeading
          tag="Why Choose Us"
          className="max-w-[885px]"
          title="Why Users Choose Us?"
        />

        {/* 3 Rating Platform Cards */}
        <div
          className="grid w-full grid-cols-1 gap-[24px] md:grid-cols-3 lg:gap-[30px]"
          data-node-id="1:11298"
        >
          {/* Google */}
          <div
            className="warm-gradient-border relative h-[245px] w-full overflow-hidden rounded-[20px] transition-transform duration-200 hover:-translate-y-1"
            data-node-id="1:11299"
          >
            <img
              alt=""
              src="/assets/shared/backgrounds/review-card-texture.webp"
              className="pointer-events-none absolute inset-0 size-full rounded-[20px] object-cover opacity-5 mix-blend-overlay"
            />
            <div className="pointer-events-none absolute left-[-141.58px] top-[15.45px] flex h-[363.094px] w-[408.946px] items-center justify-center">
              <div className="-rotate-130 flex-none">
                <div className="relative h-[460px] w-[88px]">
                  <div className="absolute inset-[-4.35%_-22.73%]">
                    <img
                      alt=""
                      src="/assets/sections/why-choose-us/google-card-beam.svg"
                      className="block size-full max-w-none"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute left-1/2 top-[55px] h-[80px] w-[233px] -translate-x-1/2 overflow-hidden">
              <div className="absolute inset-[0.03%_3.36%_6.55%_3.36%]">
                <div className="absolute inset-[-2.68%_-1.84%_-8.03%_-1.84%]">
                  <img
                    alt="Google"
                    src="/assets/sections/why-choose-us/google-logo.svg"
                    className="block size-full max-w-none"
                  />
                </div>
              </div>
            </div>
            <div className="absolute left-1/2 top-[147px] h-[32px] w-[176px] -translate-x-1/2">
              <img
                alt="5 out of 5 stars"
                src="/assets/sections/why-choose-us/five-stars.svg"
                className="block size-full max-w-none"
              />
            </div>
          </div>

          {/* Trustpilot */}
          <div
            className="warm-gradient-border relative h-[245px] w-full overflow-hidden rounded-[20px] transition-transform duration-200 hover:-translate-y-1"
            data-node-id="1:11325"
          >
            <img
              alt=""
              src="/assets/shared/backgrounds/review-card-texture.webp"
              className="pointer-events-none absolute inset-0 size-full rounded-[20px] object-cover opacity-5 mix-blend-overlay"
            />
            <div className="pointer-events-none absolute left-1/2 top-[32px] flex h-[460px] w-[88px] -translate-x-1/2 items-center justify-center">
              <div className="-scale-y-100 flex-none">
                <div className="relative h-[460px] w-[88px]">
                  <div className="absolute inset-[-4.35%_-22.73%]">
                    <img
                      alt=""
                      src="/assets/sections/why-choose-us/trustpilot-card-beam.svg"
                      className="block size-full max-w-none"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute left-1/2 top-[55px] h-[62px] w-[268px] -translate-x-1/2">
              <img
                alt="Trustpilot"
                src="/assets/sections/why-choose-us/trustpilot-logo.svg"
                className="block size-full max-w-none"
              />
            </div>
            <div className="absolute left-1/2 top-[147px] h-[32px] w-[176px] -translate-x-1/2">
              <img
                alt="5 out of 5 stars"
                src="/assets/sections/why-choose-us/five-stars.svg"
                className="block size-full max-w-none"
              />
            </div>
          </div>

          {/* Facebook */}
          <div
            className="warm-gradient-border relative h-[245px] w-full overflow-hidden rounded-[20px] transition-transform duration-200 hover:-translate-y-1"
            data-node-id="1:11348"
          >
            <img
              alt=""
              src="/assets/shared/backgrounds/review-card-texture.webp"
              className="pointer-events-none absolute inset-0 size-full rounded-[20px] object-cover opacity-5 mix-blend-overlay"
            />
            <div className="pointer-events-none absolute left-[177.69px] top-[15.45px] flex h-[363.094px] w-[408.946px] items-center justify-center">
              <div className="-rotate-50 -scale-y-100 flex-none">
                <div className="relative h-[460px] w-[88px]">
                  <div className="absolute inset-[-4.35%_-22.73%]">
                    <img
                      alt=""
                      src="/assets/sections/why-choose-us/facebook-card-beam.svg"
                      className="block size-full max-w-none"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute left-1/2 top-[67px] h-[48px] w-[248px] -translate-x-1/2 overflow-hidden">
              <div className="absolute inset-[0.03%_0_-0.09%_0]">
                <img
                  alt="Facebook"
                  src="/assets/sections/why-choose-us/facebook-logo.svg"
                  className="block size-full max-w-none"
                />
              </div>
            </div>
            <div className="absolute left-1/2 top-[147px] h-[32px] w-[176px] -translate-x-1/2">
              <img
                alt="5 out of 5 stars"
                src="/assets/sections/why-choose-us/five-stars.svg"
                className="block size-full max-w-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
