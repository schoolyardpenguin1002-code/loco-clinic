import type { Metadata } from "next";
import Link from "next/link";
import BotanicalArt from "../components/site/BotanicalArt";
import GairaiHeader from "../components/site/GairaiHeader";
import SlowReveal from "../components/SlowReveal";

export const metadata: Metadata = {
  title: {
    absolute: "看護師募集｜ロコクリニック こどもと家族の相談外来（高崎市）",
  },
  description:
    "群馬県高崎市のロコクリニックで、発達障害・不登校のこどもと家族を支える看護師を募集しています。日勤のみ・夜勤なし・完全予約制。条件より先に、わたしたちの理念を読んでください。",
  openGraph: {
    title: "看護師募集｜ロコクリニック（高崎市）",
    description:
      "発達障害・不登校のこどもと家族を支える外来の看護師募集。日勤のみ・完全予約制。まずはカジュアル面談・見学からどうぞ。",
    url: "https://www.lococlinic.com/recruit",
    siteName: "ロコクリニック",
    locale: "ja_JP",
    type: "website",
  },
};

const SERIF = { fontFamily: "var(--font-shippori-mincho), serif" } as const;

function Heading({ en, children }: { en: string; children: React.ReactNode }) {
  return (
    <SlowReveal className="mb-20 text-center">
      <p className="mb-4 text-[12.5px] tracking-[0.35em] text-[#b9a05a]">
        {en}
      </p>
      <h2 style={SERIF}>{children}</h2>
    </SlowReveal>
  );
}

function LineButton({ label = "LINEで応募・見学の相談" }: { label?: string }) {
  return (
    <a
      href="/go/line/recruit"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block rounded-full bg-[#3e7a52] px-12 py-5 text-[15.5px] font-bold tracking-[0.1em] text-white transition hover:brightness-110"
    >
      {label}
    </a>
  );
}

const NAV = [
  { name: "めざすもの", href: "#vision" },
  { name: "仕事の中身", href: "#work" },
  { name: "5つのルール", href: "#rules" },
  { name: "条件", href: "#terms" },
  { name: "応募の流れ", href: "#flow" },
];

export default function RecruitPage() {
  return (
    <div className="price-page min-h-screen w-full bg-[#fffbf6] text-[#70645c]">
      <GairaiHeader
        subtitle="こどもと家族の相談外来｜看護師募集"
        nav={NAV}
        cross={{ name: "こどもと家族の相談外来", href: "/" }}
      />

      <main className="w-full">
        {/* 1. ヒーロー */}
        <section
          className="relative overflow-hidden bg-white px-6 text-center"
          style={{ paddingTop: "170px", paddingBottom: "110px" }}
        >
          <BotanicalArt className="pointer-events-none absolute -left-14 -top-6 h-[130%] text-[#6f4e2f]" />
          <BotanicalArt className="pointer-events-none absolute -right-20 top-0 h-[120%] scale-x-[-1] text-[#b9a05a]" />
          <p className="mb-5 text-[12.5px] tracking-[0.35em] text-[#b9a05a]">
            RECRUIT
          </p>
          <h1
            className="text-[clamp(26px,4vw,40px)] font-light leading-[1.9] tracking-[0.14em]"
            style={SERIF}
          >
            <span className="inline-block">病院に来られないこどもを、</span>
            <br />
            <span className="inline-block">一緒に支えてくれませんか。</span>
          </h1>
          <p className="mx-auto mt-8 max-w-xl text-base font-light leading-loose text-[#70645c]">
            ロコクリニックの看護師募集ページです。
            <br />
            <span className="inline-block">条件の前に、わたしたちが何をめざしているかを</span>
            <span className="inline-block">読んでください。</span>
          </p>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <LineButton />
          </div>
        </section>

        {/* 2. めざすもの */}
        <section
          id="vision"
          className="px-6"
          style={{ paddingTop: "120px", paddingBottom: "120px" }}
        >
          <div className="mx-auto w-full max-w-2xl">
            <Heading en="VISION">わたしたちが、めざすもの</Heading>
            <div className="font-light leading-[2.1]">
              <p>
                条件の話から始めるのはやめておきます。待遇で選んで来た人は、待遇で去っていくからです。先に、この外来が何をやっているかを書きます。読んで何も感じなかったら、たぶん合いません。それでいいと思っています。
              </p>
              <p>
                この外来に来るのは、学校に行けていないお子さんと、そのご家族です。本人が来られない日は、親御さんだけが来ます。家から出られないお子さんのところへは、訪問看護ステーションと組んで、看護師が家まで行きます。病院で待っているだけでは会えない人たちに、どうやって届くか。それをずっと考えているクリニックです。
              </p>
              <p>
                めざしているのは、地域に「大きな家族」のようなつながりをつくることです。外来はその入口にすぎません。訪問看護、グループホーム、その先には学校のような居場所も考えています。医療の枠に収まらず、体と心と暮らしがまるごと満たされた状態を、群馬で形にしていく。10年がかりの構想です。この構想を一緒に面白がってくれる人に来てほしいのです。
              </p>
            </div>
          </div>
        </section>

        {/* 3. 仕事の中身 */}
        <section
          id="work"
          className="bg-white px-6"
          style={{ paddingTop: "120px", paddingBottom: "120px" }}
        >
          <div className="mx-auto w-full max-w-3xl">
            <Heading en="WORK">仕事の中身</Heading>
            <div className="space-y-14">
              {[
                {
                  n: "01",
                  t: "外来で、こどもと家族を迎える",
                  d: "完全予約制の、静かな外来です。診察の前後にお子さんや親御さんと話し、困りごとを拾い、院内を安心できる場所に整える。採血や検査の介助もありますが、仕事の中心は「人を迎えること」です。",
                },
                {
                  n: "02",
                  t: "診察のあいだも、家族を支える",
                  d: "不登校やひきこもりの相談は、診察室の15分だけでは足りません。親御さんの話を聴く、学校とのやりとりを整理する、次の一歩を一緒に考える。看護師が関われる余白を、意図して残しています。",
                },
                {
                  n: "03",
                  t: "訪問看護と、ひとつのチームで動く",
                  d: "同じ代表が運営する訪問看護ステーションりたのわと、日常的に連携します。外来に来られない子の様子を訪問チームから聞き、外来での見立てを訪問に返す。外来と訪問がつながっている医療機関は、群馬ではまだ多くありません。",
                },
              ].map((s) => (
                <SlowReveal key={s.n} className="flex items-start gap-8">
                  <span className="font-heading shrink-0 text-2xl font-light tracking-wider text-[#b9a05a]">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="mb-3 text-base" style={SERIF}>
                      {s.t}
                    </h3>
                    <p className="text-[15px] font-light leading-[2] text-[#70645c]">
                      {s.d}
                    </p>
                  </div>
                </SlowReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4. 5つのルール */}
        <section
          id="rules"
          className="px-6"
          style={{ paddingTop: "120px", paddingBottom: "120px" }}
        >
          <div className="mx-auto w-full max-w-2xl">
            <Heading en="OUR RULES">輪の中のルールは、5つだけ</Heading>
            <ul className="space-y-4 border-y border-[#e8e2d8] py-10 text-center text-[16px] leading-[2.2]">
              {[
                "整理整頓",
                "スマイル、ハッスル、チャレンジ",
                "嘘をつかない",
                "テイカーにならない",
                "悪口、陰口を言わない",
              ].map((r, i) => (
                <li key={r} style={SERIF}>
                  <span aria-hidden className="mr-4 text-[#b9a05a]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {r}
                </li>
              ))}
            </ul>
            <p className="mt-12 text-center font-light leading-loose">
              これが守れない人は、どれだけ技術があっても一緒に働けません。
              <br className="hidden sm:block" />
              逆に、これさえ守れるなら、小児や精神科の経験は問いません。
            </p>
          </div>
        </section>

        {/* 5. 条件 */}
        <section
          id="terms"
          className="bg-white px-6"
          style={{ paddingTop: "120px", paddingBottom: "120px" }}
        >
          <div className="mx-auto w-full max-w-2xl">
            <Heading en="TERMS">条件は、最後に正直に</Heading>
            <ul className="space-y-4 border-y border-[#e8e2d8] py-10 text-[15.5px] font-light leading-[2] text-[#70645c]">
              {[
                "募集職種：看護師・准看護師（常勤・パートどちらも相談できます）",
                "日勤のみ。夜勤・オンコールはありません",
                "完全予約制の外来です。立ちっぱなしで走り回る職場ではありません",
                "給与は経験と役割に応じて、面談でご提示します。給与と昇給の決まりは隠さず公開しています",
                "小児・精神科の経験は問いません。ブランクのある方もどうぞ",
              ].map((c) => (
                <li key={c} className="flex items-start gap-4">
                  <span aria-hidden className="mt-1 text-[#b9a05a]">
                    ─
                  </span>
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-12 text-center text-[14px] font-light leading-loose text-[#8a7a55]">
              条件は、人を釣るためのものではなく、目の前のこどもと家族に集中してもらうための設計だと考えています。
            </p>
          </div>
        </section>

        {/* 6. 応募の流れ */}
        <section
          id="flow"
          className="px-6"
          style={{ paddingTop: "120px", paddingBottom: "120px" }}
        >
          <div className="mx-auto w-full max-w-3xl">
            <Heading en="FLOW">応募の流れ</Heading>
            <div className="space-y-14">
              {[
                {
                  n: "01",
                  t: "LINEで一言、ご連絡ください",
                  d: "「求人を見て」だけで大丈夫です。履歴書はまだ要りません。",
                },
                {
                  n: "02",
                  t: "カジュアル面談・見学",
                  d: "応募を急がせることはしません。院内を見て、代表と話して、お互いに合うかどうかを確かめてください。",
                },
                {
                  n: "03",
                  t: "条件のご提示と、正式応募",
                  d: "働き方のご希望を伺ったうえで、条件を書面でご提示します。納得してからの応募で構いません。",
                },
              ].map((s) => (
                <SlowReveal key={s.n} className="flex items-start gap-8">
                  <span className="font-heading shrink-0 text-2xl font-light tracking-wider text-[#b9a05a]">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="mb-3 text-base" style={SERIF}>
                      {s.t}
                    </h3>
                    <p className="text-[15px] font-light leading-[2] text-[#70645c]">
                      {s.d}
                    </p>
                  </div>
                </SlowReveal>
              ))}
            </div>
            <div className="mt-20 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <LineButton />
            </div>
            <p className="mt-14 text-center text-[14px] font-light text-[#8a7a55]">
              訪問看護の仕事に興味のある方は、訪問看護ステーションりたのわの{" "}
              <a
                href="https://www.ritanowa.jp/recruit"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#3e7a52] underline underline-offset-4"
              >
                採用情報
              </a>{" "}
              もご覧ください。
            </p>
          </div>
        </section>
      </main>

      {/* フッター */}
      <footer className="relative overflow-hidden text-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/footer-forest.jpg')" }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-[#33261b]/82" aria-hidden />
        <div className="relative">
          <div className="border-b border-white/10 px-6 pt-28 pb-24 text-center">
            <p
              className="mb-3 text-2xl font-light tracking-[0.14em] md:text-3xl"
              style={SERIF}
            >
              応募・見学のご相談
            </p>
            <p className="mx-auto mb-8 max-w-xl text-base font-light leading-relaxed text-white/70">
              「求人を見て」の一言からで大丈夫です。
            </p>
            <div className="mx-auto flex max-w-md flex-col items-stretch justify-center gap-3 sm:flex-row">
              <a
                href="/go/line/recruit"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-full bg-[#3e7a52] px-8 py-4 text-base font-bold text-white transition hover:brightness-110"
              >
                LINEで応募・見学の相談
              </a>
            </div>
            <a
              href="tel:027-395-0443"
              className="font-heading mt-6 inline-block text-xl tracking-wider text-white/80 hover:text-white"
            >
              TEL. 027-395-0443
            </a>
          </div>
          <div className="px-6 py-12 text-center text-xs leading-loose text-white/50">
            <p style={SERIF} className="mb-2 text-sm tracking-[0.2em] text-white/70">
              LOCO CLINIC
            </p>
            <p>ロコクリニック｜群馬県高崎市浜尻町209-5（高崎問屋町駅 徒歩8分）</p>
            <p className="mt-3">
              <Link
                href="/"
                className="underline underline-offset-4 hover:text-white/80"
              >
                こどもと家族の相談外来
              </Link>
              <span className="mx-3">|</span>
              <Link
                href="/privacy-policy"
                className="underline underline-offset-4 hover:text-white/80"
              >
                プライバシーポリシー
              </Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
