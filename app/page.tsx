import { DesktopNav, MobileNav } from "@/components/mobile-nav";
import {
  OverviewSection,
  MarketSection,
  StatusSection,
  IssuesSection,
  TopicsSection,
  FlowSection,
  ActionsSection,
  AgendaSection,
  GoalSection,
} from "@/components/sections";
import { meta } from "@/lib/data";

export default function ShareSheetPage() {
  return (
    <div className="min-h-screen bg-[#f4f7f6]">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="truncate text-[11px] font-semibold uppercase tracking-widest text-teal-600">
              {meta.company}
            </p>
            <h1 className="truncate text-sm font-bold text-slate-900 sm:text-base">
              採用支援キックオフ 共有シート
            </h1>
          </div>
          <DesktopNav />
          <p className="hidden shrink-0 text-[11px] text-slate-400 lg:block">{meta.updatedAt}</p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <MobileNav />

        <div className="py-6 sm:py-8">
          <div className="mb-8 rounded-2xl border border-teal-200/60 bg-gradient-to-br from-teal-600 to-teal-700 p-5 text-white shadow-lg sm:p-6">
            <p className="text-xs font-medium text-teal-100">共有資料</p>
            <h2 className="mt-1 text-lg font-bold sm:text-xl">{meta.tagline}</h2>
            <p className="mt-3 text-sm leading-relaxed text-teal-50">
              採用強化フェーズにおける現状整理・課題・理想導線・キックオフアジェンダをまとめた資料です。
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs">採用目標：10名（今年）</span>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs">将来：20〜30名</span>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs">更新：{meta.updatedAt}</span>
            </div>
          </div>

          <main className="space-y-12 sm:space-y-14">
            <OverviewSection />
            <MarketSection />
            <StatusSection />
            <IssuesSection />
            <TopicsSection />
            <FlowSection />
            <ActionsSection />
            <AgendaSection />
            <GoalSection />
          </main>

          <footer className="mt-12 border-t border-slate-200 py-8 text-center text-xs text-slate-400">
            <p>HappinessLife株式会社 — 採用支援キックオフ共有シート</p>
            <p className="mt-1">第三者共有用資料 · {meta.updatedAt}</p>
          </footer>
        </div>
      </div>
    </div>
  );
}
