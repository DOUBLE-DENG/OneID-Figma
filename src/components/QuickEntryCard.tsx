import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const entries: { label: string; src: string }[] = [
  { label: "通讯录",     src: "/icons/i1.png" },
  { label: "认证源",     src: "/icons/i2.png" },
  { label: "企业设置",   src: "/icons/i3.png" },
  { label: "日志",       src: "/icons/i4.png" },
  { label: "帮助文档",   src: "/icons/i5.png" },
  { label: "Agent 管理", src: "/icons/i6.png" },
];

export function QuickEntryCard() {
  return (
    <Card className="h-full w-full">
      <CardHeader>
        <CardTitle>快捷入口</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-4 gap-y-5 gap-x-3">
          {entries.map((e, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-2 cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-[12px] flex items-center justify-center bg-[#F7F8FB] group-hover:bg-[#EEF0F4] transition-colors">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={e.src} alt={e.label} className="w-6 h-6" />
              </div>
              <span className="text-[12px] leading-[20px] text-muted-foreground group-hover:text-foreground">
                {e.label}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
