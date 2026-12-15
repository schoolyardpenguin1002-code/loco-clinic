import type { Metadata } from "next";
import Link from "next/link";
import BotanicalArt from "../components/site/BotanicalArt";
import GairaiHeader from "../components/site/GairaiHeader";
import SlowReveal from "../components/SlowReveal";

export const metadata: Metadata = {
  title: {
    absolute:
      "看護師募集（精神科訪問看護）｜ロコクリニック（高崎市）",
  },
  description:
    "ロコクリニック（群馬県高崎市）と同じ代表が運営する、精神科訪問看護ステーションりたのわ（高崎・前橋）で看護師を募集しています。オンコール・夜間待機なし。クリニック外来の看護師は現在募集していません。募集の詳細はりたのわの採用ページをご覧ください。",
  openGraph: {
    title: "看護師募集（精神科訪問看護）｜ロコクリニック（高崎市）",
    description:
      "精神科訪問看護ステーションりたのわ（高崎・前橋）の看護師募集。オンコール・夜間待機なし。詳細はりたのわの採用ページへ。",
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

      <main className="w-full">
        {/* ヒーロー */}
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
            <span className="inline-block">病院に来られない人のところへ、</span>
            <br />
            <span className="inline-block">一緒に行ってくれませんか。</span>
          </h1>
          <p className="mx-auto mt-8 max-w-xl text-base font-light leading-loose text-[#70645c]">
            ロコクリニックと同じ代表が運営する、
            <br />
            <span className="inline-block">精神科訪問看護ステーションりたのわ（高崎・前橋）で、</span>
            <span className="inline-block">看護師を募集しています。</span>
          </p>
        </section>

        {/* 案内 */}
        <section className="px-6" style={{ paddingTop: "110px", paddingBottom: "130px" }}>
          <div className="mx-auto w-full max-w-2xl">
            <SlowReveal className="mb-16 text-center">
              <p className="mb-4 text-[12.5px] tracking-[0.35em] text-[#b9a05a]">
                GUIDE
              </p>
              <h2 style={SERIF}>募集しているのは、訪問看護の看護師です</h2>
            </SlowReveal>
            <div className="font-light leading-[2.1]">
              <p>
                りたのわが会いに行くのは、学校や社会から離れて、家の中にいる人たちです。外来で待っているだけでは会えない人のところへ、看護師が家まで行きます。外来のクリニックと訪問看護がひとつのチームで動いているのが、わたしたちの持ち味です。
              </p>
              <p>
                オンコール・夜間待機はありません。准看護師の方、作業療法士の方、精神科や訪問看護が未経験の方もご相談いただけます。理念や条件、応募の方法は、りたのわの採用ページにまとめてあります。
              </p>
            </div>
            <div className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={RITANOWA_RECRUIT}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full bg-[#3e7a52] px-12 py-5 text-[15.5px] font-bold tracking-[0.1em] text-white transition hover:brightness-110"
              >
                りたのわの採用ページを見る
              </a>
            </div>
            <p className="mt-16 border-t border-[#e8e2d8] pt-10 text-center text-[14px] font-light leading-loose text-[#8a7a55]">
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
