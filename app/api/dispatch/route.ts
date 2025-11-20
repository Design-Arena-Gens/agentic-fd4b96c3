import { NextRequest, NextResponse } from "next/server";
import { loadConfig } from "@/lib/config";
import { isDueNowUTC } from "@/lib/time";
import { dispatchToAssociate } from "@/lib/senders";
import { AppConfig, DispatchCandidate, Schedule } from "@/lib/types";

function findTask(config: AppConfig, id: string) {
  const t = config.taskTemplates.find((x) => x.id === id);
  if (!t) throw new Error(`TaskTemplate not found: ${id}`);
  return t;
}

function dueCandidates(config: AppConfig, nowUtc: Date, windowMinutes = 10): DispatchCandidate[] {
  const out: DispatchCandidate[] = [];
  for (const sched of config.schedules) {
    if (sched.type === "daily") {
      const day = new Intl.DateTimeFormat("en-US", { timeZone: sched.timezone, weekday: "short" }).format(nowUtc);
      const dayIndex = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(day);
      if (Array.isArray(sched.days) && !sched.days.includes(dayIndex)) continue;
      if (!isDueNowUTC(nowUtc, sched.time, sched.timezone, windowMinutes)) continue;
      const task = findTask(config, sched.taskTemplateId);
      for (const aid of sched.associateIds) {
        const associate = config.associates.find((a) => a.id === aid);
        if (!associate) continue;
        out.push({
          scheduleId: sched.id,
          whenUtcIso: nowUtc.toISOString(),
          task,
          associate
        });
      }
    } else if (sched.type === "weekly") {
      const day = new Intl.DateTimeFormat("en-US", { timeZone: sched.timezone, weekday: "short" }).format(nowUtc);
      const dayIndex = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(day);
      if (dayIndex !== sched.weekday) continue;
      if (!isDueNowUTC(nowUtc, sched.time, sched.timezone, windowMinutes)) continue;
      const task = findTask(config, sched.taskTemplateId);
      for (const aid of sched.associateIds) {
        const associate = config.associates.find((a) => a.id === aid);
        if (!associate) continue;
        out.push({
          scheduleId: sched.id,
          whenUtcIso: nowUtc.toISOString(),
          task,
          associate
        });
      }
    }
  }
  return out;
}

export async function GET(req: NextRequest) {
  try {
    const config = loadConfig();
    const url = new URL(req.url);
    const dry = url.searchParams.get("dryRun") === "1";
    const windowMinutes = Math.min(Math.max(parseInt(url.searchParams.get("window") || "10", 10), 1), 60);
    const nowUtc = new Date();

    const candidates = dueCandidates(config, nowUtc, windowMinutes);
    const results = [];
    for (const c of candidates) {
      if (dry) {
        results.push({
          scheduleId: c.scheduleId,
          associateId: c.associate.id,
          channels: c.associate.channels,
          task: { id: c.task.id, title: c.task.title },
          status: "DRY_RUN"
        });
      } else {
        const sent = await dispatchToAssociate(c.associate, c.task);
        results.push(...sent.map((r) => ({ ...r, scheduleId: c.scheduleId })));
      }
    }

    return NextResponse.json({
      ok: true,
      nowUtcIso: nowUtc.toISOString(),
      dryRun: dry,
      candidates: candidates.map((c) => ({
        scheduleId: c.scheduleId,
        associateId: c.associate.id,
        channels: c.associate.channels,
        task: { id: c.task.id, title: c.task.title }
      })),
      results
    });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || "Unknown error" }, { status: 500 });
  }
}

