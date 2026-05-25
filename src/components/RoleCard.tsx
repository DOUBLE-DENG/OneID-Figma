import { ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const items = [
  { label: "企业总人数", value: 1247, link: true },
  { label: "角色", value: 23, link: true },
];

export function RoleCard() {
  return (
    <Card className="h-full w-full">
      <CardHeader>
        <CardTitle>角色管理</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {items.map((item) => (
            <div key={item.label}>
              <div className="text-[12px] leading-[20px] text-muted-foreground flex items-center gap-0.5 mb-1.5 cursor-pointer hover:text-foreground group">
                {item.label}
                {item.link && <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />}
              </div>
              <div className="text-[24px] leading-[40px] font-semibold tracking-[-0.022em]">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
