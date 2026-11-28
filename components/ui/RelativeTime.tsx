"use client";

import TimeAgo from "react-timeago";
import { makeIntlFormatter } from "react-timeago/defaultFormatter";
import { formatFullDate } from "@/lib/utils";
import Tooltip from "@/components/ui/Tooltip";
import type { Formatter } from "react-timeago";

/** "5m ago", "4h ago", "1d ago", "2w ago", "3mo ago", "1y ago" */
const intlFormatter = makeIntlFormatter({
  locale: "en",
  style: "narrow",
  numeric: "always",
});

const formatter: Formatter = (value, unit, suffix, epochMs, next, now) =>
  unit === "second"
    ? "Just now"
    : intlFormatter(value, unit, suffix, epochMs, next, now);

type RelativeTimeProps = {
  date: string;
  showTooltip?: boolean;
  tooltipPosition?: "top" | "bottom";
};

export default function RelativeTime({
  date,
  tooltipPosition = "bottom",
  showTooltip = true,
}: RelativeTimeProps) {
  const time = (
    <span className="cursor-pointer font-semibold hover:underline">
      <TimeAgo date={date} formatter={formatter} minPeriod={30} title="" />
    </span>
  );

  if (!showTooltip) return time;

  return (
    <Tooltip position={tooltipPosition} content={formatFullDate(date)}>
      {time}
    </Tooltip>
  );
}
