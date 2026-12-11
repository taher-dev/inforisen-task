import { useEffect, useState } from 'react';
import { GlowButton, SectionHeading } from './ui/Shared';

interface BlogPost {
  id: string;
  badge: string;
  date: string;
  title: string;
  excerpt: string;
  fullText: string[];
  imageSrc: string;
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: 'what-is-smm-panel-2024',
    badge: 'Smm Panel',
    date: 'Sunday, 08 Mar 2026',
    title: 'What is SMM Panel? Why SMM Panels are important in 2024?',
    excerpt:
      "In today's digital age, Social Media Marketing (SMM) is a fundamental  part of any marketing strategy. A Social Media Marketing panel (SMM  Panel) is a...",
    fullText: [
      "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is an automated platform where brands, creators, and agencies purchase targeted social proof and engagement services at wholesale rates.",
      'With algorithmic feeds favoring early interaction velocity, creators and businesses use reliable SMM panels alongside quality content to accelerate reach across Instagram, YouTube, TikTok, and Facebook.',
    ],
    imageSrc: '/assets/sections/blogs/smm-panel-guide.webp',
  },
  {
    id: 'tiktok-smm-thailand',
    badge: 'Marketing',
    date: 'Sunday, 08 Mar 2026',
    title: 'Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from',
    excerpt:
      'Welcome to the most complete guide on TikTok SMM Panels! If you want to  improve your TikTok presence, gain more followers, likes, views, and  comments,...',
    fullText: [
      'Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence, gain more followers, likes, views, and comments, choosing a direct wholesale provider with stable retention and drip-feed delivery makes all the difference.',
      'Inforisen supports instant funding, transparent per-1K pricing starting at $0.01, and REST API automation for resellers scaling TikTok growth campaigns.',
    ],
    imageSrc: '/assets/sections/blogs/tiktok-growth.webp',
  },
  {
    id: 'facebook-smm-bangladesh',
    badge: 'Smm Panel',
    date: 'Sunday, 08 Mar 2026',
    title:
      'Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh',
    excerpt:
      'Are you struggling to make your Facebook posts viral? A Facebook SMM  panel might be your secret weapon! Here is the most complete guidance  about the F...',
    fullText: [
      'Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! From page likes and followers to post reactions and live stream views, local creators and e-commerce sellers rely on fast, affordable delivery.',
      'With direct support for bKash, Nagad, Rocket, and Upay, Bangladeshi resellers and agencies can fund accounts instantly and launch Facebook campaigns without payment friction.',
    ],
    imageSrc: '/assets/sections/blogs/facebook-growth.webp',
  },
];

interface OurBlogsSectionProps {
  onViewAllBlogs: () => void;
}

export function OurBlogsSection({ onViewAllBlogs }: OurBlogsSectionProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    window.matchMedia('(max-width: 767px)').matches,
  );
  const [focusedPostId, setFocusedPostId] = useState<string | null>(null);

  useEffect(() => {
    const mobileViewport = window.matchMedia('(max-width: 767px)');
    const updateViewport = (event: MediaQueryListEvent) => {
      setIsMobileViewport(event.matches);
      if (!event.matches) {
        setFocusedPostId(null);
      }
    };
    mobileViewport.addEventListener('change', updateViewport);

    return () => mobileViewport.removeEventListener('change', updateViewport);
  }, []);

  useEffect(() => {
    if (!isMobileViewport) {
      return;
    }

    const visibleRatios = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const postId = (entry.target as HTMLElement).dataset.blogPostId;
          if (postId) {
            visibleRatios.set(postId, entry.isIntersecting ? entry.intersectionRatio : 0);
          }
        });

        const mostVisiblePost = [...visibleRatios.entries()].reduce<
          [string, number] | null
        >((mostVisible, current) => (current[1] > (mostVisible?.[1] ?? 0) ? current : mostVisible), null);

        setFocusedPostId(
          mostVisiblePost && mostVisiblePost[1] > 0.5 ? mostVisiblePost[0] : null,
        );
      },
      { threshold: [0, 0.5, 0.75, 1] },
    );

    document.querySelectorAll<HTMLElement>('[data-blog-post-id]').forEach((card) => {
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, [isMobileViewport]);

  return (
    <section
      id="blogs"
      className="relative w-full overflow-hidden py-[64px] lg:py-[80px]"
      data-node-id="1:11705"
    >
      <div className="section-container relative z-10 flex flex-col items-center gap-[48px] lg:gap-[60px]">
        <SectionHeading
          tag="Our Blogs"
          className="max-w-[760px]"
          title={
            <>
              Recently Posted <span className="text-[#ff8a3d]">Blog</span>
            </>
          }
          description={
            <p className="max-w-[660px]">
              This section addresses frequently asked questions to help you better understand our
              services, timelines, and how we deliver consistent, high-quality results.
            </p>
          }
        />

        {/* 3-Column Blog Cards Grid */}
        <div
          className="grid w-full grid-cols-1 gap-[31px] md:grid-cols-2 lg:grid-cols-3"
          data-node-id="1:11724"
        >
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              data-blog-post-id={post.id}
              role="button"
              tabIndex={0}
              aria-label={`Read more: ${post.title}`}
              onClick={() => setSelectedPost(post)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setSelectedPost(post);
                }
              }}
              className={`group relative flex w-full cursor-pointer flex-col items-start gap-[24px] rounded-[24px] border p-[16px] transition-all duration-300 ease-out hover:border-[#ff8a3d]/70 hover:bg-white/[0.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8a3d] ${
                focusedPostId === post.id
                  ? 'border-[#ff8a3d]/70 bg-white/[0.03]'
                  : 'border-transparent'
              }`}
            >
              {/* Rounded Thumbnail Card with Category Pill */}
              <div className="relative aspect-[446/326] w-full overflow-hidden rounded-[20px] bg-[#09090B]">
                <img
                  alt={post.title}
                  src={post.imageSrc}
                  className="size-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[20px] border border-[#fdf5a6]/25"
                />
                <span className="absolute bottom-[20px] right-[20px] inline-flex items-center justify-center rounded-[24px] bg-[#f7f2f2] px-[12px] py-[4px] font-geist text-[12px] font-medium leading-[1.5] text-[#ff8a3d]">
                  {post.badge}
                </span>
              </div>

              {/* Post Copy + CTA */}
              <div className="flex w-full flex-1 flex-col items-start justify-between gap-[24px]">
                <div className="flex w-full flex-col items-start gap-[8px]">
                  <div className="flex w-full flex-col items-start gap-[4px]">
                    <p className="font-geist text-[14px] font-medium leading-normal text-[#ff8a3d]">
                      {post.date}
                    </p>
                    <h3 className="font-geist text-[20px] font-semibold leading-[1.5] text-[#f7f2f2]">
                      {post.title}
                    </h3>
                  </div>
                  <p className="font-geist text-[14px] font-normal leading-[1.5] text-[#d2d2d2]">
                    {post.excerpt}
                  </p>
                </div>

                <span className="inline-flex items-center gap-[8px] font-geist text-[16px] font-semibold leading-[1.5] text-[#ff8a3d] transition-opacity group-hover:opacity-85">
                  <span>Read More</span>
                  <img
                    alt=""
                    src="/assets/sections/blogs/open-article.svg"
                    className="size-[16px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>
            </article>
          ))}
        </div>

        <GlowButton showArrow onClick={onViewAllBlogs} className="px-[28px]">
          View Our All Blog Post
        </GlowButton>
      </div>

      {/* Article Preview Modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="warm-gradient-border relative w-full max-w-[600px] overflow-hidden rounded-[20px] bg-[#161314] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPost(null)}
              aria-label="Close article preview"
              className="absolute right-4 top-4 flex size-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-[#d2d2d2] hover:border-[#ff8a3d] hover:text-white"
            >
              ✕
            </button>

            <div className="mb-4 flex items-center gap-3">
              <span className="rounded-[24px] bg-[#f7f2f2] px-[12px] py-[4px] font-geist text-[12px] font-medium text-[#ff8a3d]">
                {selectedPost.badge}
              </span>
              <span className="font-geist text-[13px] text-[#ff8a3d]">{selectedPost.date}</span>
            </div>

            <h3 className="mb-4 pr-8 font-geist text-[22px] font-semibold leading-[1.4] text-[#f7f2f2]">
              {selectedPost.title}
            </h3>

            <div className="space-y-3 font-geist text-[14px] leading-[1.6] text-[#d2d2d2]">
              {selectedPost.fullText.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
