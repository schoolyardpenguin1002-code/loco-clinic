import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Zen_Maru_Gothic } from "next/font/google";
import GairaiHeader from "../components/site/GairaiHeader";
import SlowReveal from "../components/SlowReveal";

const zenMaru = Zen_Maru_Gothic({
  weight: ["500", "700", "900"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    absolute:
      "看護師募集（精神科訪問看護）｜ロコクリニック（高崎市）",
  },
  description:
    "ロコクリニック（群馬県高崎市）とひとつのチームで動く、精神科訪問看護ステーションりたのわ（高崎・前橋）で看護師を募集しています。スポット1件4,000円〜・常勤月給30万円〜・オンコールなし。クリニック外来の看護師は現在募集していません。詳細はりたのわの採用ページへ。",
  openGraph: {
    title: "看護師募集（精神科訪問看護）｜ロコクリニック（高崎市）",
    description:
      "精神科訪問看護ステーションりたのわ（高崎・前橋）の看護師募集。スポット1件4,000円〜・常勤月給30万円〜・オンコールなし。詳細はりたのわの採用ページへ。",
    url: "https://www.lococlinic.com/recruit",
    siteName: "ロコクリニック",
    locale: "ja_JP",
    type: "website",
  },
};

const SERIF = { fontFamily: "var(--font-shippori-mincho), serif" } as const;

const RITANOWA_RECRUIT = "https://www.ritanowa.jp/recruit";

export default function RecruitPage() {
  return (
    <div className="price-page min-h-screen w-full bg-[#fffbf6] text-[#70645c]">
      <GairaiHeader
        subtitle="看護師募集（精神科訪問看護）"
        nav={[]}
        cross={{ name: "こどもと家族の相談外来", href: "/" }}
      />

      <main className={`w-full ${zenMaru.className}`}>
        {/* ここから「りたのわ」の世界観 */}
        <section
          className="relative overflow-hidden bg-[#faf8f3] px-7 text-center text-[#3d4a38] sm:px-6"
          style={{ paddingTop: "170px", paddingBottom: "130px" }}
        >
          <div className="mx-auto flex w-full max-w-3xl flex-col items-center">
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-3">
              <Image
                src="/images/ritanowa-logo.png"
                alt="りたのわのロゴ"
                width={180}
                height={180}
                className="size-14 rounded-2xl object-cover shadow-sm sm:size-16"
                priority
              />
              <div className="text-center sm:text-left">
                <p className="text-[11px] font-bold tracking-[0.3em] text-[#c9a962]">
                  RECRUIT
                </p>
                <p className="text-[13px] font-bold leading-relaxed sm:text-base">
                  <span className="inline-block">精神科訪問看護ステーション</span>{" "}
                  <span className="inline-block">りたのわ（高崎・前橋）</span>
                </p>
              </div>
            </div>

            <h1
              className="mt-12 font-black sm:mt-16"
              style={{ fontSize: "clamp(19px,5vw,38px)", letterSpacing: "0.05em", lineHeight: 2 }}
            >
              <span className="inline-block">病院に来られない人のところへ、</span>
              <br />
              <span className="inline-block">一緒に行ってくれませんか。</span>
            </h1>
            <p className="mt-8 max-w-xl px-1 text-[15px] font-medium leading-loose text-[#5a6b52] sm:text-base">
              ロコクリニックの外来とひとつのチームで動く訪問看護です。
              看護師・准看護師・作業療法士を募集しています。
            </p>

            <a
              href={RITANOWA_RECRUIT}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-12 inline-block w-full max-w-xl rounded-full bg-[#e2725b] px-8 py-5 text-[15.5px] font-black tracking-wide text-white shadow-lg transition hover:brightness-105 sm:px-10 sm:py-6 sm:text-[19px]"
            >
              りたのわの採用ページを見る →
            </a>
            <p className="mt-4 px-2 text-xs font-medium leading-relaxed text-[#5a6b52]">
              理念・募集要項・スタッフ紹介は、りたのわのサイトにまとめてあります。
            </p>

            {/* りたのわ風タイル */}
            <div className="mt-16 grid w-full max-w-2xl grid-cols-1 gap-4 sm:mt-20 sm:grid-cols-3 sm:gap-5">
              <div className="rounded-3xl bg-[#fdeee9] p-6 text-center sm:p-7">
                <p className="text-xs font-bold tracking-widest text-[#a34d3c]">
                  スポット（1件ずつ）
                </p>
                <p className="mt-2 text-2xl font-black text-[#3d4a38]">
                  1件 4,000<span className="text-base font-bold">円〜</span>
                </p>
                <p className="mt-1 text-xs font-medium text-[#5a6b52]">週1件からOK</p>
              </div>
              <div className="rounded-3xl bg-[#e4ebe0] p-6 text-center sm:p-7">
                <p className="text-xs font-bold tracking-widest text-[#3d4a38]">
                  常勤（月給）
                </p>
                <p className="mt-2 text-2xl font-black text-[#3d4a38]">
                  30<span className="text-base font-bold">万円〜</span>
                </p>
                <p className="mt-1 text-xs font-medium text-[#5a6b52]">年間休日115日</p>
              </div>
              <div className="rounded-3xl bg-[#f4ead7] p-6 text-center sm:p-7">
                <p className="text-xs font-bold tracking-widest text-[#80652e]">
                  オンコール
                </p>
                <p className="mt-2 text-2xl font-black text-[#3d4a38]">なし</p>
                <p className="mt-1 text-xs font-medium text-[#5a6b52]">夜勤もありません</p>
              </div>
            </div>
          </div>

          <Image
            src="/images/ritanowa-smile-flower.svg"
            alt=""
            width={120}
            height={120}
            aria-hidden
            className="pointer-events-none absolute bottom-8 left-8 hidden w-24 opacity-60 md:block lg:left-16"
          />
          <Image
            src="/images/ritanowa-yellow-drawing.svg"
            alt=""
            width={120}
            height={120}
            aria-hidden
            className="pointer-events-none absolute right-8 top-36 hidden w-24 opacity-60 md:block lg:right-16"
          />
        </section>

        {/* 案内 */}
        <section className="bg-[#faf8f3] px-7 sm:px-6" style={{ paddingBottom: "150px" }}>
          <div className="mx-auto w-full max-w-2xl">
            <SlowReveal>
              <div className="rounded-3xl border border-[#e8e2d8] bg-white px-6 py-10 text-[#3d4a38] sm:p-12">
                <h2 className="text-center text-[17px] font-black leading-relaxed sm:text-xl">
                  りたのわが会いに行くのは、家の中にいる人たちです
                </h2>
                <p className="mt-6 text-[14.5px] font-medium leading-[2.1] sm:text-[15px]">
                  学校や社会から離れて、外来で待っているだけでは会えない人のところへ、看護師が家まで行きます。小児・精神科が中心です。オンコール・夜間待機はなく、准看護師の方、作業療法士の方、訪問看護が未経験の方もご相談いただけます。
                </p>
                <div className="mt-10 flex flex-col items-center gap-3">
                  <a
                    href={RITANOWA_RECRUIT}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block w-full rounded-full bg-[#e2725b] px-6 py-4 text-center text-[13.5px] font-bold tracking-wide text-white transition hover:brightness-105 sm:w-auto sm:px-10 sm:text-[15px]"
                  >
                    募集要項・応募はこちら（りたのわ採用ページ）
                  </a>
                </div>
              </div>
            </SlowReveal>
            <p className="mt-16 border-t border-[#e8e2d8] pt-10 text-center text-[13px] font-medium leading-loose text-[#8a7a55] sm:text-[14px]">
              ロコクリニック外来の看護師は、現在募集していません。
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
              <a
                href={RITANOWA_RECRUIT}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-white/80"
              >
                りたのわ採用ページ
              </a>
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
