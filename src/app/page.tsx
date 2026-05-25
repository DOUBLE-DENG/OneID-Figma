import { TopBar } from "@/components/TopBar";
import { Hero } from "@/components/Hero";
import { InstalledAppsRow } from "@/components/InstalledAppsRow";
import { AppGridCard } from "@/components/AppGridCard";
import { AppOverviewCard } from "@/components/AppOverviewCard";
import { RecommendCard } from "@/components/RecommendCard";
import { ProfileCard } from "@/components/ProfileCard";
import { RoleCard } from "@/components/RoleCard";
import { QuickEntryCard } from "@/components/QuickEntryCard";
import { FadeIn } from "@/components/FadeIn";
import { AppBanner } from "@/components/AppBanner";

export default function Home() {
  return (
    <div className="relative min-h-screen page-bg">
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-[720px] pointer-events-none overflow-hidden bg-[#F7F8FB]"
      >
        <div
          className="absolute bottom-0 left-0 right-0 h-40"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, rgba(247, 248, 251, 0.6) 60%, #F7F8FB 100%)",
          }}
        />
      </div>

      <div className="relative z-10">
        {/* 顶栏：fixed 元素不能套 transform 容器，独立渲染 */}
        <TopBar />

        {/* Hero：内容上浮 */}
        <FadeIn direction="up" delay={0.1} duration={0.6}>
          <Hero />
        </FadeIn>

        {/* Hero 以下内容整体上移 48px，动画不受影响 */}
        <div className="-mt-12">

        {/* 提示 Banner */}
        <FadeIn direction="up" delay={0.15} duration={0.6}>
          <div className="relative -top-[40px] mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-5 pt-4">
            <AppBanner />
          </div>
        </FadeIn>

        {/* 已开通应用区 */}
        <FadeIn direction="up" delay={0.2} duration={0.6}>
          <section className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-5 pb-[16px]">
            <p className="text-[12px] leading-[20px] text-muted-foreground mb-3">
              最近访问
            </p>
            <InstalledAppsRow />
          </section>
        </FadeIn>

        {/* 卡片网格：错峰依次出现 */}
        <main className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-5 pt-6 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* AppGridCard：横跨左 2 列 × 2 行，底部与 RoleCard 对齐 */}
            <FadeIn direction="up" delay={0.3} duration={0.6} className="lg:col-span-2 lg:row-span-2">
              <AppGridCard />
            </FadeIn>
            {/* 右列 row-1 */}
            <FadeIn direction="up" delay={0.35} duration={0.6}>
              <ProfileCard />
            </FadeIn>
            {/* 右列 row-2 */}
            <FadeIn direction="up" delay={0.5} duration={0.6}>
              <RoleCard />
            </FadeIn>
            {/* row-3：应用概览（左 2 列） + 快捷入口（右列） */}
            <FadeIn direction="up" delay={0.45} duration={0.6} className="lg:col-span-2">
              <AppOverviewCard />
            </FadeIn>
            <FadeIn direction="up" delay={0.65} duration={0.6}>
              <QuickEntryCard />
            </FadeIn>
            {/* row-4：推荐应用（左 2 列） */}
            <FadeIn direction="up" delay={0.6} duration={0.6} className="lg:col-span-2">
              <RecommendCard />
            </FadeIn>
          </div>
        </main>

        <footer className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-5 pb-8 text-center">
          <p className="text-[12px] text-muted-foreground/70 tracking-tight">
            Copyright © 2013 - 2026 Tencent Cloud. All Rights Reserved.
          </p>
        </footer>

        </div>
      </div>
    </div>
  );
}
