export const meta = {
  title: "HappinessLife 採用支援キックオフ 共有シート",
  company: "HappinessLife株式会社",
  updatedAt: "2026年6月19日",
  tagline: "採用導線の現状整理と理想像の共有",
};

export const officialLinks = {
  homepage: {
    label: "公式ホームページ",
    url: "https://happinesslife-corp.studio.site/",
  },
  company: {
    label: "会社概要（公式）",
    url: "https://happinesslife-corp.studio.site/company",
  },
  about: {
    label: "私たちについて（公式）",
    url: "https://happinesslife-corp.studio.site/about",
  },
  telecom: {
    label: "通信事業（公式）",
    url: "https://happinesslife-corp.studio.site/1",
  },
  contact: {
    label: "お問い合わせ（公式）",
    url: "https://happinesslife-corp.studio.site/contact",
  },
  recruitment: {
    label: "公式サイト（採用情報）",
    url: "https://happinesslife-corp.studio.site/",
    note: "採用専用ページは未整備のため、公式サイトトップへご案内しています。",
  },
};

export const navItems = [
  { href: "#overview", label: "概要" },
  { href: "#market", label: "市場" },
  { href: "#status", label: "現状" },
  { href: "#issues", label: "課題" },
  { href: "#topics", label: "論点" },
  { href: "#flow", label: "導線" },
  { href: "#actions", label: "対策" },
  { href: "#agenda", label: "アジェンダ" },
  { href: "#goal", label: "ゴール" },
];

export const companyOverview = {
  tagline: "人々の生活を前進させるために『HappinessLife』を創る",
  description:
    "HappinessLife株式会社は、通信・携帯販売領域を中心に、出張販売イベント、店舗支援、販売研修、職業紹介などを行う会社。サスティナブルな成長を通じて、関わるすべてのステークホルダーを豊かにすることを目指しています。",
  profile: [
    { label: "代表取締役", value: "柴田 智" },
    { label: "設立", value: "2023年1月16日" },
    { label: "資本金", value: "100万円" },
    { label: "所在地", value: "千葉県船橋市習志野台4-67-14" },
    { label: "電話", value: "090-3238-5485" },
    { label: "メール", value: "happinesslife0116@gmail.com", wide: true },
  ],
  businesses: [
    {
      name: "通信事業",
      description:
        "au・UQ mobile・J:COM・楽天・SoftBank・Y!mobile・docomoなど大手キャリアのイベント運営・営業代行。集客からクロージングまで一貫支援し、店舗コンサル・スタッフ研修も提供。",
    },
    {
      name: "eスポーツ事業",
      description: "大会の企画・運営・動画配信までワンストップで対応。",
    },
    {
      name: "暮らしサポート事業",
      description: "スマホ操作支援、通信見直し、高齢者向けデジタルサポートなど。",
    },
    {
      name: "買取事業",
      description: "出張買取・郵送買取の2サービスを展開。",
    },
  ],
  telecomServices: [
    "イベント運営（企画立案から当日運営まで自社一貫）",
    "人材ソリューション（代理店の集客・接客・販売力向上支援）",
    "営業コンサルティング（キャリアショップ運営支援・販促コンサル）",
    "ショップスタッフ向け営業研修・トークスキル研修・販売員研修",
  ],
  representativeNote:
    "代表・柴田智氏は、店長・マネージャー経験を経て100回以上のイベントを企画・実施。全国キャリアショップでMNP半期2位の実績を持ち、代理店の収益・LTV向上に貢献。",
  strengths: ["営業力", "接客力", "育成力", "イベント企画力", "現場対応力"],
  phase: "今後の事業成長に向けて、人材採用の強化が必要なフェーズ。",
};

export const marketContext = {
  industry:
    "通信・携帯販売領域は、商材理解だけでなく、接客力・提案力・現場対応力が求められる。",
  jobSeekerView:
    "一方で、求職者側から見ると、仕事内容や働く環境がイメージしづらく、条件面だけで比較されやすい。そのため、求人媒体だけでは会社の魅力や成長環境が伝わりにくい。",
  hiringFocus: [
    "どんな人が働いているか",
    "どんなスキルが身につくか",
    "未経験でも成長できるか",
  ],
};

export const currentStatus = {
  company: [
    { label: "事業フェーズ", value: "成長フェーズ" },
    { label: "人員状況", value: "拡大に対して不足" },
    { label: "採用目標（今年）", value: "10名程度" },
    { label: "採用目標（将来）", value: "20〜30名規模" },
  ],
  hiring: [
    "これまでは紹介採用が中心",
    "本格的な採用活動はあまり行ってこなかった",
    "採用費は大きくかけていない",
    "直近で求人媒体を試したが、応募数・辞退・定着面で課題があった",
  ],
  web: [
    "採用向けのSNS活用はこれから",
    "Webサイト上で採用の安心感や魅力が十分に伝わっているかは要確認",
    "SNSから応募までの導線設計は、まだ整理が必要",
  ],
};

export const issues = [
  {
    id: 1,
    title: "採用の入口が限られている",
    description:
      "紹介採用に依存しており、今後必要な採用人数に対して母集団形成が不足する可能性がある。",
  },
  {
    id: 2,
    title: "求職者に会社の魅力が伝わりにくい",
    description:
      "営業力・育成力・成長環境といった強みが、採用向けに整理されていない。",
  },
  {
    id: 3,
    title: "Web上の応募導線が弱い可能性がある",
    description:
      "SNSやWebサイトを見た人が、会社理解から応募まで進む流れが明確ではない。",
  },
  {
    id: 4,
    title: "採用ペルソナ・ジャーニーが未整理",
    description:
      "どんな人を採りたいかが抽象的なままで、求職者の接触から応募までのカスタマージャーニーも設計できていない。",
  },
];

export const deepDiveTopics = {
  note: {
    planning:
      "以下は企画側に渡して深掘りする論点です。ペルソナ設計とカスタマージャーニー描画を軸に、具体的に「どんな人を採りたいか」「求職者がどう接触・判断・応募するか」を整理していきます。",
    nextMtg:
      "次回MTGでは、ここまで聞き切るのではなく、現状把握・課題特定・対策選定・スケジュール決めを中心に進めます。",
  },
  topics: [
    {
      title: "採用ペルソナ",
      badge: "企画で深掘り",
      items: [
        "採りたい人物像をペルソナとして具体化する（年齢・経験・価値観・動機など）",
        "未経験者／経験者それぞれの理想像を描く",
        "活躍している社員・定着しやすい人の共通点からペルソナを補強する",
        "「この人に来てほしい」が伝わる言語化・ビジュアルイメージ",
      ],
    },
    {
      title: "カスタマージャーニー（求職者導線）",
      badge: "企画で深掘り",
      items: [
        "求職者が会社を知るきっかけ（認知）から応募・定着までの接点を可視化",
        "各タッチポイントでの感情・不安・離脱要因を整理",
        "SNS → LP → 問い合わせ → 面談 → 入社 の流れを設計",
        "理想導線と現状導線のギャップをジャーニーマップ上で特定",
      ],
    },
    {
      title: "訴求軸・コンテンツ設計",
      badge: "企画で深掘り",
      items: [
        "ペルソナごとに響く魅力・訴求メッセージの整理",
        "営業力・研修・成長環境・AI活用などをどう見せるか",
        "代表・社員の想いをどの媒体・タイミングで発信するか",
      ],
    },
    {
      title: "Web導線・素材準備",
      badge: "企画で深掘り",
      items: [
        "SNS・Web・求人媒体それぞれの役割分担",
        "LP・採用ページ・LINE等の遷移設計",
        "出演者・撮影現場・研修体制など素材の洗い出し",
        "応募後の連絡フローで不安が残らない設計",
      ],
    },
  ],
};

export const currentFlow = [
  "紹介・求人媒体",
  "会社を知る",
  "仕事内容・雰囲気が十分に伝わらない",
  "応募前に不安が残る",
  "応募数が伸びにくい／辞退が起きやすい",
];

export const idealFlow = [
  "SNS投稿・紹介・求人媒体",
  "会社に興味を持つ",
  "LP・採用ページで会社理解が深まる",
  "仕事内容・人・成長環境が伝わる",
  "LINE／応募フォームで気軽に接点化",
  "面談・応募につながる",
];

export const flowGaps = [
  {
    current: "知ってもらう入口が少ない",
    ideal: "SNS・紹介・求人媒体から複数接点を作る",
  },
  {
    current: "会社理解が深まりにくい",
    ideal: "LPや採用ページで安心感を作る",
  },
  {
    current: "応募までの流れが曖昧",
    ideal: "LINE・フォーム・面談までの導線を明確にする",
  },
  {
    current: "条件比較されやすい",
    ideal: "人・環境・成長機会で選ばれる状態にする",
  },
];

export const actionPlans = {
  priority: [
    "SNS投稿の開始",
    "採用LPの作成",
    "応募導線の整理",
    "採用ターゲットの明確化",
    "会社の魅力・訴求軸の整理",
  ],
  optional: [
    "コーポレートサイトの制作／改善",
    "LINE導線の設計",
    "AI活用・営業研修の打ち出し",
    "社員紹介コンテンツの強化",
    "求人媒体との連携",
  ],
};

export const kickoffAgenda = [
  {
    step: 1,
    title: "前提共有・現状把握",
    items: [
      "今回の支援目的と採用目標の確認",
      "現在の採用状況・Web/SNSの状況整理",
      "求職者がどこから会社を知り、どう応募に至るか（現状導線）",
    ],
  },
  {
    step: 2,
    title: "課題特定",
    items: [
      "現状導線と理想導線の差分整理",
      "どこで離脱・不安が生じているか",
      "優先的に解決すべきボトルネックの特定",
    ],
  },
  {
    step: 3,
    title: "対策選定",
    items: [
      "まず着手する施策の優先順位付け",
      "SNS・LP・応募導線など各施策の方向性",
      "企画側で深掘りする論点（ペルソナ・ジャーニー）の共有",
    ],
  },
  {
    step: 4,
    title: "スケジュール・進め方",
    items: [
      "6ヶ月間で作りたい状態のすり合わせ",
      "施策ごとの大まかなスケジュール",
      "次のアクションと役割分担",
    ],
  },
];

export const kickoffGoal = {
  summary:
    "次回MTGのゴールは、ペルソナやジャーニーをその場で決め切ることではなく、現状把握・課題特定・対策選定・スケジュールを固めること。",
  framework: [
    { key: "現状把握", description: "採用・Web/SNS・導線の現状を共有し、認識を揃える" },
    { key: "課題特定", description: "理想との差分から、優先的に解くべき課題を特定する" },
    { key: "対策選定", description: "着手する施策と方向性を決め、企画深掘り論点を引き渡す" },
    { key: "スケジュール", description: "6ヶ月の到達像と大まかな進行表を決める" },
  ],
  nextStep:
    "ペルソナ設計・カスタマージャーニー描画は企画側で深掘りし、その成果をもとにSNS投稿・LP作成・応募導線設計に落とし込む。",
};
