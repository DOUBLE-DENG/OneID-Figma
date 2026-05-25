import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AppIcon } from "./AppIcon";
import { ChevronRight } from "lucide-react";

type Stat = {
  name: string;
  badge?: string;
  iconSrc?: string;
  iconGlyph?: string;
  expireAt: string;
  license: { used: number; total: number };
  active: { used: number; total: number };
  storage: { used: number; total: number; unit: string };
};

const stats: Stat[] = [
  {
    name: "Workbuddy",
    badge: "30 天后到期",
    iconSrc: "/icons/workbuddy.png",
    expireAt: "2026/06/20",
    license: { used: 287, total: 300 },
    active: { used: 241, total: 287 },
    storage: { used: 412, total: 500, unit: "G" },
  },
  {
    name: "腾讯乐享",
    iconSrc: "/icons/lexiang.png",
    expireAt: "2027/03/15",
    license: { used: 1248, total: 2000 },
    active: { used: 962, total: 1248 },
    storage: { used: 1.6, total: 5, unit: "T" },
  },
];

const ACCENT = "lab(54.1736% 13.3369 -74.6839)";

/**
 * 应用概览 - 突出主指标版式
 * 每个应用一张子卡：大数字 + 主进度条 + 底部辅助两指标
 */
function StatCard({ stat }: { stat: Stat }) {
  const licensePct = (stat.license.used / stat.license.total) * 100;
  const activePct = (stat.active.used / stat.active.total) * 100;
  const storagePct = (stat.storage.used / stat.storage.total) * 100;

  return (
    <div className="rounded-sm cursor-pointer group flex flex-col">
      {/* 顶栏：应用名 + 到期 + 右箭头 */}
      <div className="flex items-center gap-3 mb-6">
        <AppIcon
          src={stat.iconSrc}
          glyph={stat.iconGlyph}
          size={40}
          variant="tile"
          iconPadding={8}
        />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold truncate">{stat.name}</p>
          <p className="text-[11px] leading-[14px] text-muted-foreground truncate">
            到期 {stat.expireAt}
          </p>
        </div>
        <Badge
          variant={stat.badge ? "warning" : "outline"}
          className="flex-shrink-0"
        >
          {stat.badge ?? "使用中"}
        </Badge>
        <ChevronRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-foreground transition-colors transition-transform group-hover:translate-x-1 flex-shrink-0" />
      </div>

      {/* 主指标：标签 + 超大数字 */}
      <p className="text-[12px] leading-[20px] text-muted-foreground mb-1">
        授权许可数
      </p>
      <div className="mt-2 mb-4">
        <span className="text-[30px] font-semibold leading-none tracking-[-0.022em]">
          {stat.license.used}
        </span>
        <span className="text-[16px] text-muted-foreground ml-1">
          / {stat.license.total}
        </span>
      </div>

      {/* 主进度条 - 加粗 */}
      <div className="h-[4px] bg-[#F0F3F4] mb-5 overflow-hidden">
        <div
          className="h-full"
          style={{
            width: `${licensePct}%`,
            backgroundColor: ACCENT,
          }}
        />
      </div>

      {/* 辅助两个 mini 指标 */}
      <div className="grid grid-cols-2 gap-4 pt-4">
        <SubMetric
          label="活跃用户"
          value={`${stat.active.used}/${stat.active.total}`}
          pct={activePct}
        />
        <SubMetric
          label="存储空间"
          value={`${stat.storage.used}/${stat.storage.total}${stat.storage.unit}`}
          pct={storagePct}
        />
      </div>
    </div>
  );
}

function SubMetric({
  label,
  value,
  pct,
}: {
  label: string;
  value: string;
  pct: number;
}) {
  return (
    <div>
      <p className="text-[11px] leading-[16px] text-muted-foreground mb-0.5">
        {label}
      </p>
      <p className="text-[14px] font-semibold mb-1.5">{value}</p>
      <div className="h-[4px] bg-[#F0F3F4] overflow-hidden">
        <div
          className="h-full"
          style={{ width: `${pct}%`, backgroundColor: ACCENT }}
        />
      </div>
    </div>
  );
}

export function AppOverviewCard() {
  return (
    <Card className="h-full w-full">
      <CardHeader>
        <CardTitle>应用概览</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {stats.map((s, i) => (
            <StatCard key={i} stat={s} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
