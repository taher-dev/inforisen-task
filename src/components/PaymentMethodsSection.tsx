import { useEffect, useRef, useState } from 'react';
import { GlowButton, SectionHeading } from './ui/Shared';

interface PaymentMethodsSectionProps {
  onCreateAccount: () => void;
}

interface OrbitBadge {
  name: string;
  containerClass: string;
  iconSrc: string;
  iconClass: string;
}

const ORBIT_BADGES: OrbitBadge[] = [
  {
    name: 'Nexus Pay',
    containerClass: 'left-[659px] top-[180px]',
    iconSrc: '/assets/sections/payment-methods/nexus-pay.webp',
    iconClass: 'left-[15px] top-[15px] size-[50px] object-cover',
  },
  {
    name: 'UnionPay',
    containerClass: 'left-[659px] top-[428px]',
    iconSrc: '/assets/sections/payment-methods/unionpay.svg',
    iconClass: 'left-[15px] top-[15px] size-[50px]',
  },
  {
    name: 'Mastercard',
    containerClass: 'left-[1046px] top-[92px]',
    iconSrc: '/assets/sections/payment-methods/mastercard.svg',
    iconClass: 'left-[15px] top-[25px] h-[30px] w-[50px]',
  },
  {
    name: 'American Express',
    containerClass: 'left-[290px] top-[92px]',
    iconSrc: '/assets/sections/payment-methods/american-express.svg',
    iconClass: 'left-[15px] top-[15px] size-[50px]',
  },
  {
    name: 'Visa',
    containerClass: 'left-[124px] top-[353px]',
    iconSrc: '/assets/sections/payment-methods/visa.svg',
    iconClass: 'left-[10px] top-[26px] h-[33px] w-[60px]',
  },
  {
    name: 'Upay',
    containerClass: 'left-[1216px] top-[353px]',
    iconSrc: '/assets/shared/payments/upay.webp',
    iconClass: 'left-[15px] top-[15px] size-[50px] object-cover',
  },
  {
    name: 'bKash',
    containerClass: 'left-[436px] top-[289px]',
    iconSrc: '/assets/sections/payment-methods/bkash.svg',
    iconClass: 'left-[10px] top-[26px] h-[27px] w-[60px]',
  },
  {
    name: 'Nagad',
    containerClass: 'left-[882px] top-[293px]',
    iconSrc: '/assets/sections/payment-methods/nagad.svg',
    iconClass: 'left-[10px] top-[20px] h-[40px] w-[60px]',
  },
];

const ORBIT_DOTS = [
  { wrapper: 'left-[778.27px] top-[201.02px] size-[12.734px]', rotate: 'rotate-[176.38deg]' },
  { wrapper: 'left-[386px] top-[159px] size-[12.734px]', rotate: 'rotate-[176.38deg]' },
  { wrapper: 'left-[688px] top-[329.95px] size-[12.048px]', rotate: 'rotate-[-179.77deg]' },
  { wrapper: 'left-[184px] top-[239px] size-[12.048px]', rotate: 'rotate-[-179.77deg]' },
  { wrapper: 'left-[1059.5px] top-[289.34px] size-[14.498px]', rotate: 'rotate-[166.32deg]' },
  { wrapper: 'left-[823.38px] top-[448.02px] size-[12.617px]', rotate: 'rotate-[176.97deg]' },
  { wrapper: 'left-[357px] top-[428px] size-[12.617px]', rotate: 'rotate-[176.97deg]' },
];

const STAGE_WIDTH = 1400;
const STAGE_HEIGHT = 550;

export function PaymentMethodsSection({ onCreateAccount }: PaymentMethodsSectionProps) {
  const stageWrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = stageWrapperRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(Math.min(1, width / STAGE_WIDTH));
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="payment-methods"
      className="relative w-full overflow-hidden py-[64px] lg:py-[80px]"
      data-node-id="1:10636"
    >
      <div className="section-container flex flex-col items-center">
        {/* Heading + CTA */}
        <div
          className="flex w-full max-w-[885px] flex-col items-center gap-[32px]"
          data-node-id="1:10637"
        >
          <SectionHeading
            tag="Payment Methods"
            title={
              <>
                <span className="text-[#ff8a3d]">10+ Payment Methods Available</span>
                <span className="block">For International User and Local Users</span>
              </>
            }
            description={
              <div className="max-w-[673px]">
                <p>
                  Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, Upay, OK
                  Wallet, Tap, Islamic Wallet, CellFin, MTB, CityTouch, Dmoney, MCash, DBL Nexus,
                  and MeghnaPlay — all accepted.
                </p>
                <p>Every transaction is verified through Pay Station and EPS gateways.</p>
              </div>
            }
          />

          <GlowButton showArrow onClick={onCreateAccount} className="px-[28px]">
            Create An Account
          </GlowButton>
        </div>
      </div>

      {/* 3D Orbital Payment Rings — full-bleed responsive container so all 8 icons & rings fit cleanly on mobile */}
      <div className="section-container mt-[16px] max-sm:!px-2">
        <div
          ref={stageWrapperRef}
          className="relative w-full"
          style={{ height: `${Math.round(STAGE_HEIGHT * scale)}px` }}
          data-node-id="1:10660"
        >
          <div
            className="absolute left-1/2 top-0 h-[524px] w-[1400px] origin-top"
            style={{ transform: `translateX(-50%) scale(${scale}) translateY(26px)` }}
          >
            {/* Concentric 3D Ellipses SVG */}
            <div
              className="pointer-events-none absolute left-1/2 top-[-26px] h-[484px] w-[1400px] -translate-x-1/2"
              data-node-id="1:10661"
            >
              <img
                alt=""
                src="/assets/sections/payment-methods/orbit-rings.svg"
                className="block size-full max-w-none"
              />
            </div>

            {/* Orbital Nodes */}
            {ORBIT_DOTS.map((dot, idx) => (
              <div
                key={idx}
                className={`pointer-events-none absolute flex items-center justify-center ${dot.wrapper}`}
              >
                <div className={`flex-none ${dot.rotate}`}>
                  <div className="relative size-[12px] rounded-[12px] bg-white shadow-[0_0_10px_rgba(255,255,255,0.6)]">
                    <div className="absolute inset-y-1/4 left-[-25%] right-3/4 rounded-[6px] bg-white" />
                  </div>
                </div>
              </div>
            ))}

            {/* Glowing Payment Method Orbs */}
            {ORBIT_BADGES.map((badge) => (
              <div
                key={badge.name}
                title={badge.name}
                className={`group absolute size-[80px] transition-transform duration-200 hover:scale-110 ${badge.containerClass}`}
              >
                <div className="absolute inset-[-17.5%_-18.75%_-18.75%_-17.5%]">
                  <img
                    alt=""
                    src="/assets/sections/payment-methods/orb-glow.svg"
                    className="block size-full max-w-none"
                  />
                </div>
                <img
                  alt={badge.name}
                  src={badge.iconSrc}
                  className={`pointer-events-none absolute max-w-none ${badge.iconClass}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
