import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AppIcon } from "./AppIcon";
import type { LucideIcon } from "lucide-react";
import { FlaskConical, Mic, ShoppingBasket, Plus, ChevronRight, AlertCircle } from "lucide-react";

type AppItem = { name: string; icon?: LucideIcon; src?: string; isCreate?: boolean; alert?: boolean };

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
  { name: "腾讯 IOA", src: "/icons/ioa.png", alert: true },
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
          <span className="text-sm truncate group-hover:text-primary flex-1 flex items-center gap-2 min-w-0">
            <span className="truncate">{app.name}</span>
            {app.alert && (
              <AlertCircle className="h-3.5 w-3.5 flex-shrink-0 text-muted-foreground" />
            )}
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
        <span className="flex items-center gap-0.5 text-[12px] leading-[20px] text-muted-foreground hover:text-muted-foreground hover:bg-[rgb(247_248_251)] cursor-pointer transition-colors group px-2 py-0.5 rounded-md">
          应用管理
          <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </span>
      </CardHeader>
      <CardContent>
        <AppGrid apps={activated} />
      </CardContent>

      <div className="mx-6 border-t border-[#F0F3F4]" />

      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle>自建应用 (3)</CardTitle>
        <span className="flex items-center gap-0.5 text-[12px] leading-[20px] text-muted-foreground hover:text-muted-foreground hover:bg-[rgb(247_248_251)] cursor-pointer transition-colors group px-2 py-0.5 rounded-md">
          应用管理
          <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </span>
      </CardHeader>
      <CardContent>
        <AppGrid apps={selfBuilt} />
      </CardContent>
    </Card>
  );
}
