import { ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export function ProfileCard() {
  return (
    <Card className="h-full w-full bg-white">
      <CardContent className="p-8 h-full flex flex-col">
        <div className="flex items-start gap-3 mb-4">
          <Avatar className="h-14 w-14 ring-1 ring-[#E9ECF1]">
            <AvatarImage src="/avatars/avatar.png" alt="VickyWu" />
            <AvatarFallback className="bg-orange-200 text-orange-900 text-lg">
              V
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold">VickyWu(吴微可)</h3>
              <div className="text-[12px] leading-[20px] text-muted-foreground flex items-center gap-0.5 cursor-pointer hover:text-foreground group">
                账号中心
                <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
            <Badge variant="outline" className="mt-1.5">
              企业信息管理员
            </Badge>
          </div>
        </div>

        <div className="space-y-3 text-sm pt-4 mt-auto">
          <Row label="企业组织" value="腾讯（科技）有限公司" />
          <Row
            label="所属角色"
            value={
              <span>
                超级管理员等 10 项{" "}
                <a className="text-primary hover:underline ml-1 cursor-pointer">
                  身份与权限管理
                </a>
              </span>
            }
          />
        </div>
      </CardContent>
    </Card>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-[12px] leading-[20px] text-muted-foreground w-16 flex-shrink-0">
        {label}
      </span>
      <span className="flex-1">{value}</span>
    </div>
  );
}
