import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type App = {
  name: string;
  icon?: LucideIcon;
  src?: string;
  badges: string[];
  desc: string;
  ctaLabel?: string;
};

const apps: App[] = [
  {
    name: "self-improving-agent",
    src: "/icons/app-rec-1.png",
    badges: ["技能工具"],
    desc: "此AI技能通过记录学习、错误和纠正，实现持续自我优化。适用于处理意外操作失误、用户行为纠正以及发现更优解决方案的待...",
  },
  {
    name: "Free Ride - Unlimited free AI",
    src: "/icons/app-rec-2.png",
    badges: ["AI 智能", "浏览器自动化增强", "多媒体"],
    desc: "技能可抓取并阅读 YouTube 视频内容，助您快速总结视频内容、解答疑问或提取关键信息。",
  },
  {
    name: "Github",
    src: "/icons/app-rec-3.png",
    badges: ["AI 智能", "协同办公"],
    desc: "通过 gh CLI 与 GitHub 进行高效交互，支持处理议题、拉取请求、CI 运行及执行高级查询，简化开发工作流程。",
  },
  {
    name: "Proactive Agent",
    src: "/icons/app-rec-4.png",
    badges: ["AI 智能", "协同办公"],
    desc: "技能可抓取并阅读 YouTube 视频内容，助您快速总结视频内容、解答疑问或提取关键信息。",
    ctaLabel: "开通应用",
  },
  {
    name: "gws-gmail-read",
    src: "/icons/app-rec-5.png",
    badges: ["AI 智能", "协同办公"],
    desc: "Multi Search Engine 搜索引擎，支持搜索、过滤、无需 API 密钥。",
  },
  {
    name: "Nano Banana Pro",
    src: "/icons/app-rec-6.png",
    badges: ["AI 智能", "协同办公"],
    desc: "通过 gh CLI 与 GitHub 进行高效交互，支持处理议题、拉取请求、CI 运行及执行高级查询，简化开发工作流程。",
  },
];

function AppCard({ app }: { app: App }) {
  return (
    <div className="bg-[#F7F8FB] rounded-lg p-5 hover:bg-[#EEF0F4] transition-colors cursor-pointer flex flex-col">
      {/* 第一行：icon + 标题，垂直居中 */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-[12px] overflow-hidden flex-shrink-0">
          {app.src && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={app.src} alt="" className="w-full h-full object-cover" />
          )}
        </div>
        <div className="flex-1 min-w-0 flex items-center justify-between gap-2">
          <h4 className="text-sm font-semibold truncate">{app.name}</h4>
          {app.ctaLabel && (
            <a className="flex items-center gap-0.5 text-[12px] leading-[20px] text-muted-foreground hover:text-foreground cursor-pointer transition-colors group flex-shrink-0">
              {app.ctaLabel}
              <ChevronRight className="h-3.5 w-3.5 transition-colors transition-transform group-hover:translate-x-1" />
            </a>
          )}
        </div>
      </div>
      {/* 第二行：描述文案 */}
      <p className="text-[12px] leading-[20px] text-muted-foreground line-clamp-3 mb-4">{app.desc}</p>
      {/* 第三行：标签置底 */}
      <div className="flex flex-wrap gap-1 mt-auto">
        {app.badges.map((b, i) => (
          <Badge key={i} variant="outline" className="text-xs">
            {b}
          </Badge>
        ))}
      </div>
    </div>
  );
}

export function RecommendCard() {
  return (
    <Card className="h-full w-full">
      <CardHeader>
        <CardTitle>应用推荐</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {apps.map((a, i) => (
            <AppCard key={i} app={a} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
