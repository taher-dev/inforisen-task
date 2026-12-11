import { useState } from 'react';
import { GlowButton, SectionHeading } from './ui/Shared';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-smm-panel',
    question: 'What is an SMM panel?',
    answer:
      'An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing.',
  },
  {
    id: 'account-safety',
    question: 'Is my account safe? Do you need my password?',
    answer:
      'Yes, your account stays completely safe. We never ask for your password or login credentials—you only need to provide the public profile or post link when placing an order.',
  },
  {
    id: 'delivery-speed',
    question: 'How fast does delivery start?',
    answer:
      'Most orders start automatically within minutes of placement. Exact start times and delivery speeds depend on the specific service tier and are clearly listed before you order.',
  },
  {
    id: 'refills',
    question: 'Do you offer refills?',
    answer:
      'Yes. Refill-eligible services include an automatic or one-click refill guarantee within the stated warranty window if any natural drop occurs.',
  },
  {
    id: 'refunds',
    question: 'Can I get a refund?',
    answer:
      'If an order cannot be fulfilled, gets canceled before processing, or fails due to a service issue, the unused amount is refunded directly to your Inforisen panel balance automatically.',
  },
  {
    id: 'drip-feed',
    question: 'What is drip feed delivery?',
    answer:
      'Drip feed breaks a larger order into smaller batches delivered gradually over fixed intervals, helping your engagement growth look organic rather than appearing all at once.',
  },
  {
    id: 'minimum-order',
    question: 'What is the minimum order?',
    answer:
      'Minimum order quantities vary by service and start as low as 10 to 100 units, with transparent wholesale rates starting from $0.01 per 1K.',
  },
];

interface FaqSectionProps {
  onContactUs: () => void;
}

export function FaqSection({ onContactUs }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string>('what-is-smm-panel');

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq"
      className="relative w-full overflow-hidden py-[72px] lg:py-[80px] lg:min-h-[889px]"
      data-node-id="1:11641"
    >
      {/* Full-Section Flipped Dark Neon Background with #000000d9 Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        data-node-id="1:11642"
      >
        <div className="size-full -scale-y-100 rotate-180">
          <div className="relative size-full overflow-hidden">
            <img
              alt=""
              src="/assets/sections/faq/background.webp"
              className="size-full object-cover object-center lg:absolute lg:left-[-8.03%] lg:top-[-39.76%] lg:h-[171.09%] lg:w-[138.61%] lg:max-w-none"
            />
            <div className="absolute inset-0 bg-[#000000d9]" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div
        className="section-container relative z-10 flex flex-col items-start justify-between gap-[48px] lg:flex-row lg:gap-[80px] xl:gap-[195px]"
        data-node-id="1:11643"
      >
        {/* Left Column */}
        <div
          className="flex w-full max-w-[520px] flex-col items-start gap-[32px]"
          data-node-id="1:11644"
        >
          <SectionHeading
            align="left"
            tag="Frequently Asked Question"
            title={
              <span className="capitalize">
                <span className="text-[#ff8a3d]">Most asked questions</span>
                <span className="block">on our SMM Panel</span>
              </span>
            }
            description={
              <p className="max-w-[360px]">
                See our replies to some of the most asked questions about SMM panels.
              </p>
            }
          />

          <GlowButton showArrow onClick={onContactUs} className="px-[28px]">
            Contact Us
          </GlowButton>
        </div>

        {/* Right FAQ Accordion */}
        <div
          className="flex w-full max-w-[685px] flex-col items-start"
          data-node-id="1:11667"
        >
          {FAQ_ITEMS.map((item) => {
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
                      'linear-gradient(108.23deg, rgb(255, 138, 61) 10.054%, rgb(198, 53, 8) 118.93%)',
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
                      {item.question}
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
                          {item.answer}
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
