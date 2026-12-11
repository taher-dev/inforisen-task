interface PaymentTile {
  id: string;
  name: string;
  src: string;
  boxClass: string;
  imgClass?: string;
  clipClass?: string;
  brightFlash?: boolean;
}

const PAY_STATION_TILES: PaymentTile[] = [
  {
    id: 'ps-visa',
    name: 'Visa',
    src: '/assets/sections/payments/visa.svg',
    boxClass: 'h-[40px] w-[72px]',
  },
  {
    id: 'ps-mastercard',
    name: 'Mastercard',
    src: '/assets/sections/payments/mastercard.svg',
    boxClass: 'h-[40px] w-[66px]',
  },
  {
    id: 'ps-amex',
    name: 'American Express',
    src: '/assets/sections/payments/american-express.svg',
    boxClass: 'h-[30px] w-[107px]',
  },
  {
    id: 'ps-unionpay',
    name: 'UnionPay',
    src: '/assets/sections/payments/unionpay.svg',
    boxClass: 'h-[40px] w-[63px]',
  },
  {
    id: 'ps-bkash',
    name: 'bKash',
    src: '/assets/sections/payments/bkash.svg',
    boxClass: 'h-[40px] w-[90px]',
  },
  {
    id: 'ps-nagad',
    name: 'Nagad',
    src: '/assets/sections/payments/nagad.svg',
    boxClass: 'h-[40px] w-[90px]',
  },
  {
    id: 'ps-rocket',
    name: 'Rocket',
    src: '/assets/sections/payments/rocket.webp',
    boxClass: 'h-[40px] w-[66px] overflow-hidden',
    imgClass: 'absolute left-[0.08%] top-[-33.33%] h-[166.67%] w-full max-w-none',
  },
  {
    id: 'ps-upay',
    name: 'Upay',
    src: '/assets/shared/payments/upay.webp',
    boxClass: 'size-[55px]',
    imgClass: 'size-full object-cover',
  },
  {
    id: 'ps-ok-wallet',
    name: 'OK Wallet',
    src: '/assets/sections/payments/ok-wallet.webp',
    boxClass: 'h-[50px] w-[76px]',
    imgClass: 'size-full object-cover',
  },
  {
    id: 'ps-tap',
    name: 'tap',
    src: '/assets/sections/payments/tap.webp',
    boxClass: 'size-[50px] overflow-hidden',
    imgClass: 'absolute left-[-9.26%] top-[-8.72%] h-[116.51%] w-[395.83%] max-w-none',
  },
  {
    id: 'ps-islami-wallet',
    name: 'Islami Wallet',
    src: '/assets/sections/payments/islami-wallet.webp',
    boxClass: 'h-[50px] w-[70px] overflow-hidden rounded-[8px]',
    imgClass: 'absolute left-[-49.08%] top-[-19.47%] h-[154.32%] w-[196.81%] max-w-none',
  },
  {
    id: 'ps-cellfin',
    name: 'Cellfin',
    src: '/assets/sections/payments/cellfin.webp',
    boxClass: 'h-[45px] w-[92px] overflow-hidden rounded-[8px]',
    imgClass: 'size-full rounded-[8px] object-cover',
  },
  {
    id: 'ps-mtb',
    name: 'Mutual Trust Bank',
    src: '/assets/sections/payments/mutual-trust-bank.webp',
    boxClass: 'h-[25px] w-[100px]',
    imgClass: 'size-full object-cover',
  },
  {
    id: 'ps-citytouch',
    name: 'Citytouch',
    src: '/assets/sections/payments/citytouch.webp',
    boxClass: 'size-[60px]',
    imgClass: 'size-full object-cover',
  },
  {
    id: 'ps-dmoney',
    name: 'Dmoney',
    src: '/assets/sections/payments/dmoney.webp',
    boxClass: 'h-[25px] w-[120px]',
    imgClass: 'size-full object-cover',
  },
  {
    id: 'ps-mcash',
    name: 'MCash',
    src: '/assets/sections/payments/mcash.webp',
    boxClass: 'h-[40px] w-[102px]',
    imgClass: 'size-full object-cover',
    brightFlash: true,
  },
];

const EPS_TILES: PaymentTile[] = [
  {
    id: 'eps-visa',
    name: 'Visa',
    src: '/assets/sections/payments/visa.svg',
    boxClass: 'h-[40px] w-[72px]',
  },
  {
    id: 'eps-mastercard',
    name: 'Mastercard',
    src: '/assets/sections/payments/mastercard.svg',
    boxClass: 'h-[40px] w-[66px]',
  },
  {
    id: 'eps-amex',
    name: 'American Express',
    src: '/assets/sections/payments/american-express.svg',
    boxClass: 'h-[30px] w-[107px]',
  },
  {
    id: 'eps-nexus',
    name: 'Nexus Pay',
    src: '/assets/sections/payments/nexus-pay.webp',
    boxClass: 'h-[40px] w-[80px] overflow-hidden',
    imgClass: 'absolute left-[-11.99%] top-[-61.67%] h-[250%] w-[125%] max-w-none',
  },
  {
    id: 'eps-unionpay',
    name: 'UnionPay',
    src: '/assets/sections/payments/unionpay-eps.svg',
    boxClass: 'h-[40px] w-[63px]',
  },
  {
    id: 'eps-rocket',
    name: 'Rocket',
    src: '/assets/sections/payments/rocket.webp',
    boxClass: 'h-[40px] w-[66px] overflow-hidden',
    imgClass: 'absolute left-[0.08%] top-[-33.33%] h-[166.67%] w-full max-w-none',
  },
  {
    id: 'eps-ok-wallet',
    name: 'OK Wallet',
    src: '/assets/sections/payments/ok-wallet.webp',
    boxClass: 'h-[50px] w-[76px]',
    imgClass: 'size-full object-cover',
  },
  {
    id: 'eps-bkash',
    name: 'bKash',
    src: '/assets/sections/payments/bkash.svg',
    boxClass: 'h-[40px] w-[90px]',
    brightFlash: true,
  },
  {
    id: 'eps-tap',
    name: 'tap',
    src: '/assets/sections/payments/tap.webp',
    boxClass: 'size-[50px] overflow-hidden',
    imgClass: 'absolute left-[-9.26%] top-[-8.72%] h-[116.51%] w-[395.83%] max-w-none',
  },
  {
    id: 'eps-meghna-pay',
    name: 'Meghna Pay',
    src: '/assets/sections/payments/meghna-pay.webp',
    boxClass: 'size-[80px]',
    imgClass: 'size-full object-cover',
  },
  {
    id: 'eps-nagad',
    name: 'Nagad',
    src: '/assets/sections/payments/nagad.svg',
    boxClass: 'h-[40px] w-[90px]',
  },
  {
    id: 'eps-mcash',
    name: 'MCash',
    src: '/assets/sections/payments/mcash.webp',
    boxClass: 'h-[40px] w-[102px]',
    imgClass: 'size-full object-cover',
  },
  {
    id: 'eps-upay',
    name: 'Upay',
    src: '/assets/shared/payments/upay.webp',
    boxClass: 'size-[55px]',
    imgClass: 'size-full object-cover',
  },
  {
    id: 'eps-cellfin',
    name: 'Cellfin',
    src: '/assets/sections/payments/cellfin.webp',
    boxClass: 'h-[45px] w-[92px] overflow-hidden rounded-[8px]',
    imgClass: 'size-full rounded-[8px] object-cover',
  },
];

function GatewayTile({ tile }: { tile: PaymentTile }) {
  return (
    <div className="group relative flex h-[92px] w-full flex-col items-center justify-center overflow-hidden rounded-[12px] border border-[#8f542e] bg-black transition-colors duration-200 hover:border-[#ff8a3d] sm:h-[100px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-25px] top-0 flex size-[221px] items-center justify-center"
      >
        <img
          alt=""
          src={tile.brightFlash ? '/assets/sections/payments/bright-tile-glow.svg' : '/assets/sections/payments/tile-glow.svg'}
          className={`size-[221px] rotate-180 ${tile.brightFlash ? 'opacity-100' : 'opacity-50'}`}
        />
      </div>
      <div className={`relative z-10 shrink-0 ${tile.boxClass}`}>
        <img
          alt={tile.name}
          src={tile.src}
          className={tile.imgClass ?? 'block size-full max-w-none'}
        />
      </div>
    </div>
  );
}

export function PaymentsSection() {
  return (
    <section
      id="payments"
      className="relative w-full overflow-hidden pb-[72px] pt-[100px] lg:pb-[80px] lg:pt-[120px]"
      data-node-id="1:11779"
    >
      <div className="section-container relative z-10 flex flex-col items-start gap-[120px] lg:gap-[150px]">
        {/* Pay Station Container */}
        <div
          className="relative w-full rounded-[20px] border-2 border-[#ff8a3d] bg-black px-[20px] pb-[28px] pt-[56px] sm:px-[32px] lg:p-[40px]"
          data-node-id="1:11780"
        >
          {/* Verified by PayStation Floating Badge Header */}
          <div
            className="absolute left-[20px] top-[-54px] h-[87px] w-[210px] origin-left scale-90 rounded-[16px] bg-black sm:left-[120px] sm:top-[-62px] sm:scale-100"
            data-node-id="1:11937"
          >
            <div className="absolute left-[calc(50%+0.5px)] top-[30px] h-[57px] w-[183px] -translate-x-1/2 overflow-hidden">
              <img
                alt="Pay Station"
                src="/assets/sections/payments/paystation-badge.webp"
                className="pointer-events-none absolute left-[-56.77%] top-[-31.58%] h-[601.75%] w-[766%] max-w-none"
              />
            </div>
            <p className="absolute left-[20px] top-[18px] -translate-y-1/2 whitespace-nowrap font-geist text-[16px] font-bold leading-[1.5] text-[#f7f2f2]">
              Verified by
            </p>
          </div>

          <div className="grid w-full grid-cols-2 gap-[12px] sm:grid-cols-4 lg:grid-cols-8">
            {PAY_STATION_TILES.map((tile) => (
              <GatewayTile key={tile.id} tile={tile} />
            ))}
          </div>
        </div>

        {/* EPS Container */}
        <div
          className="relative w-full rounded-[20px] border-2 border-[#ff8a3d] bg-black px-[20px] pb-[28px] pt-[56px] sm:px-[32px] lg:p-[40px]"
          data-node-id="1:11940"
        >
          {/* Pay With EPS Floating Badge Header */}
          <div
            className="pointer-events-none absolute left-[20px] top-[-64px] flex origin-left scale-75 items-end sm:left-[120px] sm:top-[-78px] sm:scale-100"
            data-node-id="1:12083"
          >
            <div className="flex h-[75px] w-[210px] items-center rounded-[16px] bg-black pl-[18px]">
              <p className="whitespace-nowrap font-geist text-[40px] font-bold leading-[1.5] text-[#0d6b4f]">
                Pay With
              </p>
            </div>
            <div className="flex h-[108px] w-[200px] items-center justify-center rounded-[16px] bg-black">
              <img
                alt="EPS"
                src="/assets/sections/payments/eps-logo.webp"
                className="h-[108px] w-[178px] object-contain"
              />
            </div>
          </div>

          <div className="grid w-full grid-cols-2 gap-[12px] sm:grid-cols-4 lg:grid-cols-7">
            {EPS_TILES.map((tile) => (
              <GatewayTile key={tile.id} tile={tile} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
