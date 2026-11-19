"use client";

import Tooltip from "@/components/ui/Tooltip";
import { formatFullDate, formatPostTime } from "@/lib/utils";

export default function PostTime({ createdAt }: { createdAt: string }) {
  return (
    <Tooltip content={formatFullDate(createdAt)}>
      <span className="cursor-pointer font-semibold hover:underline">
        {formatPostTime(createdAt)}
      </span>
    </Tooltip>
  );
}
