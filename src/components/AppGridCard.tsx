import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AppIcon } from "./AppIcon";
import type { LucideIcon } from "lucide-react";
import { FlaskConical, Mic, ShoppingBasket, Plus, ChevronRight } from "lucide-react";

type AppItem = { name: string; icon?: LucideIcon; src?: string; isCreate?: boolean };

const selfBuilt: AppItem[] = [
  { name: "测试应用", icon: FlaskConical },
  { name: "Ad Blocker", src: "/icons/adblocker.svg" },
  { name: "Paste", src: "/icons/paste.png" },
  { name: "Day One日记", src: "/icons/dayone.png" },
  { name: "熊掌记", src: "/icons/bear.png" },
  { name: "Just Press Record", icon: Mic },
  { name: "Grocery", icon: ShoppingBasket },
  { name: "创建应用", icon: Plus, isCreate: true },
];

const activated: AppItem[] = [
  { name: "CodeBuddy", src: "/icons/codebuddy.png" },
  { name: "腾讯会议", src: "/icons/meeting.png" },
  { name: "WorkBuddy", src: "/icons/workbuddy.png" },
  { name: "腾讯 IOA", src: "/icons/ioa.png" },
  { name: "腾讯文档", src: "/icons/docs.png" },
  { name: "腾讯乐享", src: "/icons/lexiang.png" },
];

function AppGrid({ apps }: { apps: AppItem[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-4">
      {apps.map((app, i) => (
        <div key={i} className="flex items-center gap-3 group cursor-pointer">
          <AppIcon
            icon={app.icon}
            src={app.src}
            size={32}
            variant="tile"
            iconPadding={8}
            className={app.isCreate ? "bg-[#F7F8FB] shadow-none" : undefined}
          />
          <span className="text-sm truncate group-hover:text-primary">
            {app.name}
          </span>
        </div>
      ))}
    </div>
  );
}

export function AppGridCard() {
  return (
    <Card className="h-full w-full">
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle>已开通应用 (23)</CardTitle>
        <a className="flex items-center gap-0.5 text-[12px] leading-[20px] text-muted-foreground hover:text-foreground cursor-pointer transition-colors group">
          应用管理
          <ChevronRight className="h-3.5 w-3.5 transition-colors transition-transform group-hover:translate-x-1" />
        </a>
      </CardHeader>
      <CardContent>
        <AppGrid apps={activated} />
      </CardContent>

      <div className="mx-6 border-t border-[#F0F3F4]" />

      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle>自建应用 (3)</CardTitle>
        <a className="flex items-center gap-0.5 text-[12px] leading-[20px] text-muted-foreground hover:text-foreground cursor-pointer transition-colors group">
          应用管理
          <ChevronRight className="h-3.5 w-3.5 transition-colors transition-transform group-hover:translate-x-1" />
        </a>
      </CardHeader>
      <CardContent>
        <AppGrid apps={selfBuilt} />
      </CardContent>
    </Card>
  );
}
