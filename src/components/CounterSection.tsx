import { GlowButton } from './ui/Shared';

interface StatCardData {
  label: string;
  value: string;
  iconSrc: string;
  iconWrapperClass: string;
  iconInnerClass?: string;
  flipped?: boolean;
  capitalizeLabel?: boolean;
}

const TOP_ROW_STATS: StatCardData[] = [
  {
    label: 'Total active users',
    value: '13,485',
    iconSrc: '/assets/sections/counter/active-users.svg',
    iconWrapperClass: 'h-[50px] w-[62px]',
    iconInnerClass: 'inset-[9.37%_4.22%_19.89%_2.87%]',
    capitalizeLabel: true,
  },
  {
    label: 'Total Services',
    value: '4,298',
    iconSrc: '/assets/sections/counter/services.svg',
    iconWrapperClass: 'size-[50px]',
    flipped: true,
  },
  {
    label: 'Total Users',
    value: '13,590',
    iconSrc: '/assets/sections/counter/users.svg',
    iconWrapperClass: 'size-[50px]',
    iconInnerClass: 'inset-[9.37%_5.21%_19.89%_5.21%]',
  },
  {
    label: 'Total Orders',
    value: '13,90,199',
    iconSrc: '/assets/sections/counter/orders.svg',
    iconWrapperClass: 'size-[50px]',
    iconInnerClass: 'inset-[0_10.72%]',
    flipped: true,
  },
];

const BOTTOM_ROW_STATS: StatCardData[] = [
  {
    label: 'Total completed orders',
    value: '11,09,869',
    iconSrc: '/assets/sections/counter/completed-orders.svg',
    iconWrapperClass: 'size-[50px]',
    iconInnerClass: 'inset-[4.68%_4.73%_4.68%_4.69%]',
    capitalizeLabel: true,
  },
  {
    label: 'Total Ticket',
    value: '10,561',
    iconSrc: '/assets/sections/counter/support-tickets.svg',
    iconWrapperClass: 'size-[50px]',
    iconInnerClass: 'inset-[8.37%_2.08%_8.33%_2.08%]',
    flipped: true,
  },
];

function StatCard({
  label,
  value,
  iconSrc,
  iconWrapperClass,
  iconInnerClass,
  flipped = false,
  capitalizeLabel = false,
}: StatCardData) {
  return (
    <div className="relative flex h-[186px] w-full max-w-[327px] flex-col items-center justify-center rounded-[12px] px-6 py-[28px] transition-transform duration-200 hover:-translate-y-1">
      {/* Card Gradient Surface with Double Warm Border Shadow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-[12px] shadow-[0px_0px_0px_1px_#8f542e66,0px_0px_0px_3px_#231f20,0px_0px_0px_4px_#8f542ecc] ${
          flipped ? '-scale-y-100 rotate-180' : ''
        }`}
        style={{
          backgroundImage:
            'linear-gradient(126.66deg, rgb(35, 31, 32) 18.8%, rgb(28, 23, 23) 73.044%, rgb(255, 119, 0) 125.63%)',
        }}
      />

      {/* Icon */}
      <div className={`relative z-10 shrink-0 overflow-hidden ${iconWrapperClass}`}>
        {iconInnerClass ? (
          <div className={`absolute ${iconInnerClass}`}>
            <img alt="" src={iconSrc} className="block size-full max-w-none" />
          </div>
        ) : (
          <img alt="" src={iconSrc} className="block size-full max-w-none" />
        )}
      </div>

      {/* Stat Text */}
      <div className="relative z-10 mt-[22px] flex flex-col items-center gap-[4px] text-center">
        <p
          className={`font-geist text-[14px] font-medium leading-normal text-[#d2d2d2] ${
            capitalizeLabel ? 'capitalize' : ''
          }`}
        >
          {label}
        </p>
        <p className="font-geist text-[28px] font-semibold leading-normal text-[#ff8a3d]">
          {value}
        </p>
      </div>
    </div>
  );
}

export function CounterSection() {
  const handleScrollToServices = () => {
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      className="relative flex w-full flex-col items-center justify-end overflow-hidden pb-[20px] pt-[80px] lg:min-h-[672px] lg:pt-[133px]"
      data-node-id="1:9610"
    >
      {/* Background Orange Side Flares */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[672px] w-[1920px] -translate-x-1/2"
        data-node-id="1:9611"
      >
        <div className="absolute inset-[-8.16%_-8.3%_-8.18%_-8.33%]">
          <img
            alt=""
            src="/assets/sections/counter/side-flares.svg"
            className="block size-full max-w-none"
          />
        </div>
      </div>

      {/* Stats Grid + Button */}
      <div
        className="section-container relative z-10 flex flex-col items-center gap-[48px] lg:gap-[60px]"
        data-node-id="1:9614"
      >
        <div className="flex w-full flex-col items-center gap-[31px]" data-node-id="1:9615">
          {/* Top Row: 4 Cards */}
          <div
            className="grid w-full grid-cols-1 justify-items-center gap-[24px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-[31px]"
            data-node-id="1:9616"
          >
            {TOP_ROW_STATS.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>

          {/* Bottom Row: 2 Centered Cards */}
          <div
            className="grid w-full max-w-[685px] grid-cols-1 justify-items-center gap-[24px] sm:grid-cols-2 lg:gap-[31px]"
            data-node-id="1:9671"
          >
            {BOTTOM_ROW_STATS.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>
        </div>

        <GlowButton
          showArrow
          onClick={handleScrollToServices}
          className="w-[280px]"
        >
          Starting Prices
        </GlowButton>
      </div>
    </section>
  );
}
