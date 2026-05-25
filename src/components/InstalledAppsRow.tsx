import { AppIcon } from "./AppIcon";
import type { LucideIcon } from "lucide-react";

type AppItem = { name: string; icon?: LucideIcon; src?: string };

const installed: AppItem[] = [
  { name: "CodeBuddy", src: "/icons/codebuddy.png" },
  { name: "腾讯会议", src: "/icons/meeting.png" },
  { name: "腾讯文档", src: "/icons/docs.png" },
  { name: "腾讯 IOA", src: "/icons/ioa.png" },
  { name: "WorkBuddy", src: "/icons/workbuddy.png" },
  { name: "腾讯乐享", src: "/icons/lexiang.png" },
];

export function InstalledAppsRow() {
  return (
    <div className="flex flex-wrap items-start gap-y-5 gap-x-12">
      {installed.map((app, i) => (
        <a
          key={i}
          className="flex flex-col items-center gap-2 group cursor-pointer"
        >
          <AppIcon
            icon={app.icon}
            src={app.src}
            size={56}
            variant="tile"
            iconPadding={10}
            className="rounded-[16px]"
          />
          <span className="text-[12px] leading-[20px] text-muted-foreground truncate max-w-[80px] text-center group-hover:text-foreground">
            {app.name}
          </span>
        </a>
      ))}
    </div>
  );
}
