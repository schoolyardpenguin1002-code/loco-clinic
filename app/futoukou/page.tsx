import type { Metadata } from "next";
import Link from "next/link";
import BotanicalArt from "../components/site/BotanicalArt";
import FixedCta from "../components/site/FixedCta";
import GairaiHeader from "../components/site/GairaiHeader";
import SlowReveal from "../components/SlowReveal";

export const metadata: Metadata = {
  title: {
    absolute:
      "不登校の相談先を高崎でお探しの方へ｜ロコクリニック こどもと家族の相談外来",
  },
  description:
    "群馬県高崎市で不登校の相談先をお探しの親御さんへ。ロコクリニックの「こどもと家族の相談外来」は、保険診療・完全予約制。親御さんだけの相談から始められます。薬にはほとんど頼らず、生活の立て直し・ご家庭での関わり方・学校との連携を軸に、お子さんとご家族を支えます。",
  openGraph: {
    title: "不登校の相談先を高崎でお探しの方へ｜ロコクリニック",
    description:
      "親御さんだけの相談から始められます。薬にはほとんど頼らず、生活の立て直しと学校との連携を軸にした相談外来です。保険診療・完全予約制。",
    url: "https://www.lococlinic.com/futoukou",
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

function LineButton({ label = "LINEで予約・ご相談" }: { label?: string }) {
  return (
    <a
      href="/go/line/futoukou"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block rounded-full bg-[#3e7a52] px-12 py-5 text-[15.5px] font-bold tracking-[0.1em] text-white transition hover:brightness-110"
    >
      {label}
    </a>
  );
}

function ReserveButton({ label = "Web予約はこちら" }: { label?: string }) {
  return (
    <a
      href="/go/web/futoukou"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block rounded-full border border-[#3e7a52] px-12 py-5 text-[15.5px] font-bold tracking-[0.1em] text-[#3e7a52] transition hover:bg-[#3e7a52]/10"
    >
      {label}
    </a>
  );
}

const NAV = [
  { name: "こんなとき", href: "#concerns" },
  { name: "相談先の選び方", href: "#where" },
  { name: "この外来の進め方", href: "#approach" },
  { name: "費用", href: "#price" },
  { name: "受診の流れ", href: "#flow" },
  { name: "よくある質問", href: "#faq" },
];

export default function FutoukouPage() {
  return (
    <div className="price-page min-h-screen w-full bg-[#fffbf6] text-[#70645c]">
      <GairaiHeader
        subtitle="こどもと家族の相談外来｜不登校のご相談"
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
            SCHOOL REFUSAL SUPPORT
          </p>
          <h1
            className="text-[clamp(26px,4vw,40px)] font-light leading-[1.9] tracking-[0.14em]"
            style={SERIF}
          >
            <span className="inline-block">不登校の相談先を、</span>
            <br />
            <span className="inline-block">高崎で探している方へ。</span>
          </h1>
          <p className="mx-auto mt-8 max-w-xl text-base font-light leading-loose text-[#70645c]">
            ロコクリニックの「こどもと家族の相談外来」です。
            <br />
            <span className="inline-block">初回は、親御さんおひとりでの相談で</span>
            <span className="inline-block">大丈夫です。</span>
          </p>
          <p className="mt-8 text-[13.5px] tracking-[0.2em] text-[#8a7a55]">
            保険診療｜完全予約制｜親御さんだけの相談OK
          </p>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <LineButton />
            <ReserveButton />
          </div>
        </section>

        {/* 2. こんなとき */}
        <section
          id="concerns"
          className="px-6"
          style={{ paddingTop: "120px", paddingBottom: "120px" }}
        >
          <div className="mx-auto w-full max-w-3xl">
            <Heading en="CONCERNS">こんなとき、ご相談ください</Heading>
            <ul className="space-y-4 border-y border-[#e8e2d8] py-10 text-[15.5px] font-light leading-[2] text-[#70645c]">
              {[
                "学校を休み始めて数週間。担任の先生とは話したが、その先が見えない",
                "スクールカウンセラーには相談した。でも、家での毎日は変わらないまま",
                "昼夜逆転してきた。朝の頭痛や腹痛など、体の心配も出てきた",
                "発達の特性が関係しているのではないか、と感じている",
                "本人は「病院には行かない」「誰とも話したくない」と言っている",
              ].map((c) => (
                <li key={c} className="flex items-start gap-4">
                  <span aria-hidden className="mt-1 text-[#b9a05a]">
                    ─
                  </span>
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-14 text-center font-light leading-loose">
              うちの子のことを、どこに相談すればいいのか。
              <br className="hidden sm:block" />
              その入口で立ち止まっているご家族は、少なくありません。
              <br />
              この外来は、親御さんだけの相談から始められます。
            </p>
          </div>
        </section>

        {/* 3. 相談先の選び方 */}
        <section
          id="where"
          className="bg-white px-6"
          style={{ paddingTop: "120px", paddingBottom: "120px" }}
        >
          <div className="mx-auto w-full max-w-2xl">
            <Heading en="WHERE TO ASK">どこに相談するか、迷っている方へ</Heading>
            <div className="font-light leading-[2.1]">
              <p>
                不登校の相談先は、ひとつではありません。学校の先生やスクールカウンセラー、市の教育相談、フリースクールや居場所づくりの団体。それぞれに役割があって、どれが正解ということはありません。実際には、いくつかを組み合わせていくことがほとんどです。
              </p>
              <p>
                そのなかで、医療機関が出番になるのは、たとえばこんなときです。昼夜逆転や食欲の乱れなど、生活と体の調子が崩れてきたとき。朝の頭痛・腹痛・だるさの裏に、体の病気が隠れていないか確かめたいとき。発達の特性が関係していそうなとき。そして、本人が家から出られず、外の支援にどこからもつながれないとき。
              </p>
              <p>
                この外来は、学校に行かせることをゴールにしません。先に整えるのは、眠りと食事と昼間の過ごし方です。生活が整い、体力が戻り、安心できる居場所ができると、その先のこと──学校に戻るのか、別の場を選ぶのか──を、はじめて本人が選べるようになります。学校やほかの相談先と役割を分け合いながら、医療の側からご家族を支えます。
              </p>
            </div>
          </div>
        </section>

        {/* 4. この外来の進め方 */}
        <section
          id="approach"
          className="px-6"
          style={{ paddingTop: "120px", paddingBottom: "120px" }}
        >
          <div className="mx-auto w-full max-w-3xl">
            <Heading en="APPROACH">この外来の、進め方</Heading>
            <div className="space-y-14">
              {[
                {
                  n: "01",
                  t: "親御さんだけの相談から始められます",
                  d: "本人が受診を嫌がるのは、普通のことです。まず親御さんから家での様子を伺い、ご家庭でできることを一緒に組み立てます。お子さんが来られるようになったら、そのときに来てもらえば十分です。",
                },
                {
                  n: "02",
                  t: "薬にはほとんど頼りません",
                  d: "この外来でまず取り組むのは、お話を重ねること、生活リズムの立て直し、ご家庭での関わり方の調整です。お薬を使う場面はかぎられていて、必要と判断したときにだけ、理由をご説明したうえで最小限を短く使います。",
                },
                {
                  n: "03",
                  t: "学校とのやりとりも、一緒に",
                  d: "出席の扱いや配慮のお願いなど、学校に向けた意見書をお書きできます。何をどこまで学校に伝えるかは、ご本人・ご家族と相談して決めます。",
                },
                {
                  n: "04",
                  t: "家から出られないお子さんには、訪問という形も",
                  d: "ご希望があれば、看護師がご自宅に伺って、本人と少しずつ関係をつくっていく方法があります。親でも先生でもない大人との出会いが、変わるきっかけになることがよくあります。",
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
            <p className="mt-16 text-center text-[14px] font-light">
              <Link
                href="/morning"
                className="text-[#3e7a52] underline underline-offset-4"
              >
                朝起きられない・昼夜逆転のご相談について、くわしくはこちら →
              </Link>
            </p>
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <LineButton label="まずは親御さんだけでLINE相談" />
              <ReserveButton />
            </div>
          </div>
        </section>

        {/* 5. 費用 */}
        <section
          id="price"
          className="bg-white px-6"
          style={{ paddingTop: "120px", paddingBottom: "120px" }}
        >
          <div className="mx-auto w-full max-w-2xl">
            <Heading en="PRICE">費用について</Heading>
            <p className="text-center font-light leading-loose">
              保険診療です。予約料やカウンセリング料はいただきません。
            </p>
            <div className="mt-12 rounded-2xl border border-[#e8e2d8] bg-[#fffbf6] px-7 py-12 sm:px-12">
              <p
                className="mx-auto max-w-md text-center text-[16px] leading-[2.2]"
                style={SERIF}
              >
                群馬県内にお住まいのお子さんは、高校3年生の年度末まで、診察・検査・お薬とも、窓口でのご負担はありません。
              </p>
              <p className="mx-auto mt-8 max-w-md text-center text-[13px] font-light leading-[2] text-[#8a7a55]">
                子ども医療費助成（福祉医療）によるものです。18歳になって最初の3月31日まで対象で、所得制限はありません。診断書・意見書などの文書料は、助成の対象外のため実費となります。
              </p>
            </div>
          </div>
        </section>

        {/* 6. 受診の流れ */}
        <section
          id="flow"
          className="px-6"
          style={{ paddingTop: "120px", paddingBottom: "120px" }}
        >
          <div className="mx-auto w-full max-w-3xl">
            <Heading en="FLOW">受診の流れ</Heading>
            <div className="space-y-14">
              {[
                {
                  n: "01",
                  t: "LINEで一言、ご連絡ください",
                  d: "「不登校のことで」だけでも大丈夫です。ご予約は、こちらからの返信をもって確定します。",
                },
                {
                  n: "02",
                  t: "親御さんだけの事前相談（15分・無料）",
                  d: "お電話またはオンラインで状況を伺い、この外来でお力になれるかどうかを先にお伝えします。",
                },
                {
                  n: "03",
                  t: "初診",
                  d: "完全予約制です。ゆっくりお話を伺います。待合室で他のご家族と一緒になることは、ほぼありません。",
                },
                {
                  n: "04",
                  t: "必要に応じて、その先の支援をご案内",
                  d: "診察の結果をふまえて、看護師のご自宅訪問、地域の相談先や居場所など、お子さんとご家族に合う形をご提案します。",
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
              <ReserveButton />
            </div>
          </div>
        </section>

        {/* 7. FAQ */}
        <section
          id="faq"
          className="bg-white px-6"
          style={{ paddingTop: "120px", paddingBottom: "120px" }}
        >
          <div className="mx-auto w-full max-w-2xl">
            <Heading en="FAQ">よくある質問</Heading>
            <div className="border-t border-[#e8e2d8]">
              {[
                [
                  "本人が受診を嫌がります",
                  "それがいちばん多いご相談です。親御さんだけの相談から始めて、ご家庭での関わり方を先に変えていきます。本人が動けるようになるのを待たずに、できることがあります。",
                ],
                [
                  "診断や受診歴がなくても、相談できますか",
                  "できます。診断名がつくかどうかは、相談の条件ではありません。「病院に行くほどなのかわからない」という段階からどうぞ。",
                ],
                [
                  "受診したことが、学校に伝わりませんか",
                  "医療機関から学校に自動的に伝わることはありません。学校と連携する場合は、何をどこまで伝えるかを、ご本人・ご家族と相談してから動きます。",
                ],
                [
                  "薬を勧められませんか",
                  "最初から薬には頼りません。まず生活リズムとご家庭での関わり方から整えます。お薬が必要と判断した場合にだけ、理由をご説明したうえでご相談します。",
                ],
                [
                  "学校には行かせたほうがいいのでしょうか",
                  "ご家庭ごとに答えが違う問いです。学校に戻ることだけをゴールにせず、本人が安心して過ごせる生活を先に作る、という順番で一緒に考えます。",
                ],
                [
                  "高崎市外からでも相談できますか",
                  "できます。群馬県内にお住まいのお子さんは、子ども医療費助成により窓口でのご負担はありません。県外の方は、いったん窓口でお支払いのうえ、お住まいの市町村への申請で払い戻しとなります。",
                ],
              ].map(([q, a]) => (
                <details key={q} className="group border-b border-[#e8e2d8]">
                  <summary className="flex cursor-pointer items-start gap-5 py-8 text-[15.5px] leading-[1.9] [&::-webkit-details-marker]:hidden">
                    <span aria-hidden className="text-[#b9a05a]" style={SERIF}>
                      Q
                    </span>
                    <span style={SERIF}>{q}</span>
                  </summary>
                  <div className="flex items-start gap-5 pb-10">
                    <span aria-hidden className="text-[#3e7a52]" style={SERIF}>
                      A
                    </span>
                    <p className="text-[14.5px] font-light leading-[2] text-[#70645c]">
                      {a}
                    </p>
                  </div>
                </details>
              ))}
            </div>
            <p className="mt-14 text-center text-[14px] font-light text-[#8a7a55]">
              発達・不登校のご相談の全体は{" "}
              <Link href="/" className="text-[#3e7a52] underline underline-offset-4">
                こどもと家族の相談外来
              </Link>{" "}
              を、朝起きられないお子さんのご相談は{" "}
              <Link
                href="/morning"
                className="text-[#3e7a52] underline underline-offset-4"
              >
                朝・眠りの相談
              </Link>{" "}
              をご覧ください。
            </p>
          </div>
        </section>

        {/* 8. この外来が、めざしているもの */}
        <section className="px-6" style={{ paddingTop: "120px", paddingBottom: "120px" }}>
          <div className="mx-auto w-full max-w-2xl">
            <Heading en="VISION">この外来が、めざしているもの</Heading>
            <div className="font-light leading-[2.1]">
              <p>
                不登校のご家庭は、孤立しやすいものです。学校との連絡、毎朝のやりとり、きょうだいのこと。全部を家の中だけで抱えて、親御さんのほうが先に参ってしまう。それがいちばん心配です。
              </p>
              <p>
                この外来は、医療だけで何とかしようとは考えていません。診察では食事や眠りの話をたくさんしますし、学校や、地域の居場所、フリースクール、支援者のみなさんと手を分け合いながら、ご家族のまわりに頼れる人と場所を少しずつ増やしていきます。大きな家族がひとつ増えた、くらいの気持ちで使ってもらえる場所でありたいと思っています。
              </p>
            </div>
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
              ご予約・ご相談
            </p>
            <p className="mx-auto mb-8 max-w-xl text-base font-light leading-relaxed text-white/70">
              「不登校のことで」の一言からで大丈夫です。親御さんだけでどうぞ。
            </p>
            <div className="mx-auto flex max-w-md flex-col items-stretch justify-center gap-3 sm:flex-row">
              <a
                href="/go/line/futoukou"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-full bg-[#3e7a52] px-8 py-4 text-base font-bold text-white transition hover:brightness-110"
              >
                LINEで予約・相談
              </a>
              <a
                href="/go/web/futoukou"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-full border border-white/60 px-8 py-4 text-base font-bold text-white transition hover:bg-white/10"
              >
                Web予約はこちら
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
                href="/mental"
                className="underline underline-offset-4 hover:text-white/80"
              >
                こころとくらしの相談外来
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

      <FixedCta lineUrl="/go/line/futoukou" reserveUrl="/go/web/futoukou" />
    </div>
  );
}
