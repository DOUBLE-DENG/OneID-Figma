import { AsciiHeroCanvas } from "@/components/AsciiHeroCanvas";

/**
 * Hero - ASCII plasma 动画背景 + 前景文案
 */
export function Hero() {
  return (
    <div className="relative h-[302px] w-full pt-14">
      {/* ASCII plasma 动画背景 */}
      <AsciiHeroCanvas />
      <div className="mx-auto h-full w-full max-w-[1440px] px-4 sm:px-6 lg:px-5 flex flex-col justify-end pb-[80px] relative z-10">
        <p className="text-[32px] leading-[48px] font-semibold text-ink mb-2 tracking-[-0.022em]">
          Welcome！
          <br />
          VickyWu 吴微可
        </p>
      </div>
    </div>
  );
}
