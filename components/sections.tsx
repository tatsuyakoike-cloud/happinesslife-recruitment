import {
  companyOverview,
  officialLinks,
  currentStatus,
  marketContext,
  issues,
  deepDiveTopics,
  currentFlow,
  idealFlow,
  flowGaps,
  actionPlans,
  kickoffAgenda,
  kickoffGoal,
} from "@/lib/data";
import {
  Section,
  Card,
  StatCard,
  BulletList,
  FlowSteps,
  GapCompare,
  TopicCard,
  IssueCard,
  AgendaItem,
  ExternalLink,
  LinkCard,
} from "@/components/ui";

export function OverviewSection() {
  return (
    <Section id="overview" number={1} title="会社概要">
      <div className="space-y-4">
        <Card>
          <p className="text-sm font-semibold text-teal-800">{companyOverview.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">{companyOverview.description}</p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {companyOverview.profile.map((item) => (
              <div
                key={item.label}
                className={`rounded-lg bg-slate-50 px-3 py-2.5 ${
                  "wide" in item && item.wide ? "col-span-2 sm:col-span-3" : ""
                }`}
              >
                <p className="text-[11px] font-medium text-slate-500">{item.label}</p>
                <p
                  className={`mt-0.5 font-medium text-slate-900 ${
                    "wide" in item && item.wide
                      ? "break-all text-xs leading-relaxed sm:text-sm"
                      : "text-sm"
                  }`}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">事業内容</p>
            <div className="mt-3 space-y-3">
              {companyOverview.businesses.map((biz) => (
                <div key={biz.name} className="rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-3">
                  <p className="text-sm font-bold text-slate-900">{biz.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{biz.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              通信事業の主なサービス
            </p>
            <ul className="mt-2 space-y-1.5">
              {companyOverview.telecomServices.map((s) => (
                <li key={s} className="text-sm text-slate-700 before:mr-2 before:text-teal-500 before:content-['·']">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-4 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-600">
            {companyOverview.representativeNote}
          </p>

          <div className="mt-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">強み</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {companyOverview.strengths.map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-teal-100 px-3 py-1 text-xs font-medium text-teal-800"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-4 rounded-xl border border-teal-100 bg-teal-50/40 px-3.5 py-2.5 text-sm text-slate-700">
            {companyOverview.phase}
          </p>
        </Card>

        <Card>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">関連リンク</p>
          <div className="space-y-2">
            <LinkCard {...officialLinks.homepage} />
            <LinkCard {...officialLinks.company} />
            <LinkCard {...officialLinks.about} />
            <LinkCard {...officialLinks.telecom} />
            <LinkCard {...officialLinks.recruitment} />
            <LinkCard {...officialLinks.contact} />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <ExternalLink href={officialLinks.homepage.url} variant="button">
              公式サイトへ
            </ExternalLink>
            <ExternalLink href={officialLinks.recruitment.url} variant="button-outline">
              採用情報を見る
            </ExternalLink>
          </div>
        </Card>
      </div>
    </Section>
  );
}

export function MarketSection() {
  return (
    <Section id="market" number={2} title="市場・採用環境の整理">
      <div className="space-y-4">
        <Card>
          <p className="text-sm leading-relaxed text-slate-700">{marketContext.industry}</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">{marketContext.jobSeekerView}</p>
        </Card>
        <Card className="border-teal-200 bg-teal-50/30">
          <p className="text-xs font-semibold text-teal-700">採用で見せるべきこと</p>
          <ul className="mt-3 space-y-2">
            {marketContext.hiringFocus.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm font-medium text-teal-900">
                <span className="text-teal-500">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </Section>
  );
}

export function StatusSection() {
  return (
    <Section id="status" number={3} title="現状整理">
      <div className="space-y-5">
        <div>
          <h3 className="mb-3 text-sm font-bold text-slate-800">会社の状況</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {currentStatus.company.map((item) => (
              <StatCard key={item.label} label={item.label} value={item.value} />
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold text-slate-800">採用の状況</h3>
          <Card>
            <BulletList items={currentStatus.hiring} />
          </Card>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold text-slate-800">Web・SNSの状況</h3>
          <Card>
            <BulletList items={currentStatus.web} />
          </Card>
        </div>
      </div>
    </Section>
  );
}

export function IssuesSection() {
  return (
    <Section id="issues" number={4} title="現時点で見えている問題">
      <div className="space-y-3">
        {issues.map((issue) => (
          <IssueCard key={issue.id} {...issue} />
        ))}
      </div>
    </Section>
  );
}

export function TopicsSection() {
  return (
    <Section id="topics" number={5} title="これから深掘りすべき論点">
      <div className="space-y-4">
        <Card className="border-teal-200 bg-teal-50/40">
          <p className="text-xs font-semibold text-teal-800">次回MTGで進めること</p>
          <p className="mt-2 text-sm leading-relaxed text-teal-900">{deepDiveTopics.note.nextMtg}</p>
        </Card>
        <Card className="border-slate-200 bg-slate-50/60">
          <p className="text-xs font-semibold text-slate-700">企画側に渡す深掘り論点</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{deepDiveTopics.note.planning}</p>
        </Card>
        <div className="grid gap-3 sm:grid-cols-2">
          {deepDiveTopics.topics.map((topic) => (
            <TopicCard key={topic.title} {...topic} />
          ))}
        </div>
      </div>
    </Section>
  );
}

export function FlowSection() {
  return (
    <Section id="flow" number={6} title="現状の導線と理想の導線">
      <div className="space-y-6">
        <div>
          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-800">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            現状の導線
          </h3>
          <FlowSteps steps={currentFlow} variant="warning" />
        </div>
        <div>
          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-800">
            <span className="h-2 w-2 rounded-full bg-teal-500" />
            理想の導線
          </h3>
          <FlowSteps steps={idealFlow} variant="success" />
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold text-slate-800">当日確認したい差分</h3>
          <GapCompare items={flowGaps} />
        </div>
      </div>
    </Section>
  );
}

export function ActionsSection() {
  return (
    <Section id="actions" number={7} title="対策案">
      <div className="space-y-4">
        <Card className="border-teal-200">
          <h3 className="mb-3 text-sm font-bold text-teal-800">まず対応したいこと</h3>
          <BulletList items={actionPlans.priority} />
        </Card>
        <Card>
          <h3 className="mb-3 text-sm font-bold text-slate-700">必要に応じて検討すること</h3>
          <BulletList items={actionPlans.optional} />
        </Card>
      </div>
    </Section>
  );
}

export function AgendaSection() {
  return (
    <Section id="agenda" number={8} title="キックオフ当日のアジェンダ">
      <div>
        {kickoffAgenda.map((item) => (
          <AgendaItem key={item.step} {...item} />
        ))}
      </div>
    </Section>
  );
}

export function GoalSection() {
  return (
    <Section id="goal" number={9} title="キックオフでのゴール">
      <Card className="border-teal-300 bg-gradient-to-br from-teal-50 to-white">
        <p className="text-sm leading-relaxed text-slate-700">{kickoffGoal.summary}</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {kickoffGoal.framework.map((item) => (
            <div key={item.key} className="rounded-xl border border-teal-200 bg-white p-3.5">
              <p className="text-sm font-bold text-teal-700">{item.key}</p>
              <p className="mt-1 text-xs text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 rounded-xl bg-teal-600 px-4 py-3 text-sm font-medium text-white">
          {kickoffGoal.nextStep}
        </p>
      </Card>
    </Section>
  );
}
