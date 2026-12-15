import type { Metadata } from "next";
import Link from "next/link";
import BotanicalArt from "../components/site/BotanicalArt";
import FixedCta from "../components/site/FixedCta";
import GairaiHeader from "../components/site/GairaiHeader";
import SlowReveal from "../components/SlowReveal";

export const metadata: Metadata = {
  title: {
    absolute:
      "ひきこもりの相談先を高崎でお探しのご家族へ｜ロコクリニック こどもと家族の相談外来",
  },
  description:
    "群馬県高崎市でひきこもりの相談先をお探しのご家族へ。ロコクリニックは、本人が来られなくても、ご家族だけの相談から始められる医療機関です。10代から大人の方まで。保険診療・完全予約制。ご希望があれば、看護師がご自宅に伺う訪問という形もあります。",
  openGraph: {
    title: "ひきこもりの相談先を高崎でお探しのご家族へ｜ロコクリニック",
    description:
      "本人が来られなくても、ご家族だけの相談から始められます。10代から大人の方まで。保険診療・完全予約制。家から出られない方には、訪問という形もあります。",
    url: "https://www.lococlinic.com/hikikomori",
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
      href="/go/line/hikikomori"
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
      href="/go/web/hikikomori"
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

export default function HikikomoriPage() {
  return (
    <div className="price-page min-h-screen w-full bg-[#fffbf6] text-[#70645c]">
      <GairaiHeader
        subtitle="こどもと家族の相談外来｜ひきこもりのご相談"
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
            HIKIKOMORI SUPPORT
          </p>
          <h1
            className="text-[clamp(26px,4vw,40px)] font-light leading-[1.9] tracking-[0.14em]"
            style={SERIF}
          >
            <span className="inline-block">本人を連れて来られなくても、</span>
            <br />
            <span className="inline-block">相談は始められます。</span>
          </h1>
          <p className="mx-auto mt-8 max-w-xl text-base font-light leading-loose text-[#70645c]">
            高崎市の、ひきこもりのご相談を受けている外来です。
            <br />
            <span className="inline-block">10代のお子さんから、大人のご家族のことまで。</span>
            <span className="inline-block">ご家族だけでどうぞ。</span>
          </p>
          <p className="mt-8 text-[13.5px] tracking-[0.2em] text-[#8a7a55]">
            保険診療｜完全予約制｜ご家族だけの相談OK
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
                "部屋から出てこない日が増えた。声をかけるべきか、そっとしておくべきか、わからない",
                "学校を離れてから、あるいは仕事を辞めてから、外とのつながりが途切れたまま数ヶ月、数年たっている",
                "昼夜逆転が続いている。食事や入浴のリズムも崩れてきた",
                "本人は「病院には行かない」と言っている。家族が代わりに動けるのか知りたい",
                "市の窓口や支援機関には相談した。でも、本人が動かないので先に進まない",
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
              家の中のことは、外からは見えません。
              <br className="hidden sm:block" />
              誰にも相談できないまま、ご家族だけで何年も抱えていることがあります。
              <br />
              この外来は、ご家族だけの相談から始められます。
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
                ひきこもりの相談先には、県や市のひきこもり支援センター、保健所や保健センター、居場所づくりをしているNPOなどがあります。それぞれに役割があり、どれが正解ということはありません。実際には、いくつかを組み合わせていくことがほとんどです。
              </p>
              <p>
                そのなかで、医療機関が出番になるのは、たとえばこんなときです。昼夜逆転や食事の乱れなど、生活と体の調子が崩れてきたとき。気分の落ち込みや強い不安、強迫的な行動など、こころの不調が見えてきたとき。発達の特性が関係していそうなとき。そして、本人が外の支援にどこからもつながれず、動き出すきっかけそのものが見つからないときです。
              </p>
              <p>
                この外来は、外に出すことをゴールにしません。先に整えるのは、眠りと食事と、家の中での安心です。ご家族の関わり方が変わるだけで、家の空気が変わり、本人が少しずつ動き出すことがあります。行政やほかの支援先と役割を分け合いながら、医療の側からご家族を支えます。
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
                  t: "ご家族だけの相談から始められます",
                  d: "本人が受診を望まないのは、ひきこもりの相談ではむしろ普通のことです。まずご家族から家での様子を伺い、声のかけ方、距離の取り方、生活の整え方を一緒に組み立てます。本人が来られるようになったら、そのときに来てもらえば十分です。",
                },
                {
                  n: "02",
                  t: "年齢で区切りません",
                  d: "10代のお子さんから、20代、30代、それ以上の大人の方のことまで。学校を離れてからの年数や、働いていた頃からの空白の長さも問いません。どの段階からでも相談できます。",
                },
                {
                  n: "03",
                  t: "薬にはほとんど頼りません",
                  d: "まず取り組むのは、お話を重ねること、生活リズムの立て直し、ご家族の関わり方の調整です。お薬を使う場面はかぎられていて、必要と判断したときにだけ、理由をご説明したうえで最小限を短く使います。",
                },
                {
                  n: "04",
                  t: "家から出られない方には、訪問という形があります",
                  d: "ご希望があれば、看護師がご自宅に伺って、本人と少しずつ関係をつくっていく方法があります。家族でも支援窓口の人でもない誰かとの出会いが、変わるきっかけになることがよくあります。外来と訪問を、ひとつの医療機関としてつなげて動けるのが、この外来の持ち味です。",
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
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <LineButton label="まずはご家族だけでLINE相談" />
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
                群馬県内にお住まいのお子さんは、高校3年生の年度末まで、窓口でのご負担はありません。大人の方は、保険診療の自己負担分のみです。
              </p>
              <p className="mx-auto mt-8 max-w-md text-center text-[13px] font-light leading-[2] text-[#8a7a55]">
                お子さんは子ども医療費助成（福祉医療）によるもので、所得制限はありません。診断書などの文書料は実費となります。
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
            <Heading en="FLOW">相談の流れ</Heading>
            <div className="space-y-14">
              {[
                {
                  n: "01",
                  t: "LINEで一言、ご連絡ください",
                  d: "「ひきこもりのことで」だけでも大丈夫です。ご本人の年齢と、おおまかな状況を添えていただけると、ご案内がスムーズです。",
                },
                {
                  n: "02",
                  t: "ご家族だけの事前相談（15分・無料）",
                  d: "お電話またはオンラインで状況を伺い、この外来でお力になれるかどうかを先にお伝えします。",
                },
                {
                  n: "03",
                  t: "初回の相談",
                  d: "完全予約制です。ご家族だけで構いません。ゆっくりお話を伺い、いま家の中でできることから一緒に組み立てます。",
                },
                {
                  n: "04",
                  t: "必要に応じて、その先の支援をご案内",
                  d: "ご本人の診察、看護師のご自宅訪問、地域の支援先など、ご本人とご家族に合う形をご提案します。急がず、順番に進めます。",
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
                  "本人が受診を拒んでいます。家族だけで意味がありますか",
                  "あります。ご家族の関わり方と家の中の空気が変わることが、本人が動き出すいちばんの土台になります。実際、最初の数回はご家族だけ、という進み方がこの外来ではいちばん多い形です。",
                ],
                [
                  "もう何年もこの状態です。いまさら相談してもいいのでしょうか",
                  "期間の長さは、相談の条件ではありません。長くなっているほど、ご家族だけで抱え続けるのは大変です。どの段階からでもどうぞ。",
                ],
                [
                  "大人の子どものことでも相談できますか",
                  "できます。20代、30代、それ以上の方のご相談も受けています。年齢で区切ることはありません。",
                ],
                [
                  "病気なのかどうか、わかりません",
                  "それを一緒に見立てるのが医療機関の役割です。病名がつくかどうかは相談の条件ではありませんし、診断を急ぐこともしません。",
                ],
                [
                  "本人に受診をどう切り出せばいいですか",
                  "切り出し方そのものを、事前相談でご一緒に考えます。無理に説得することはお勧めしていません。本人が動けない間は、ご家族と私たちで進められることから始めます。",
                ],
                [
                  "訪問してもらうことはできますか",
                  "ご希望があれば、看護師がご自宅に伺う形をご案内できます。初回から訪問ありきではなく、ご本人の様子を伺いながら、合うタイミングでご提案します。",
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
              不登校のご相談は{" "}
              <Link
                href="/futoukou"
                className="text-[#3e7a52] underline underline-offset-4"
              >
                不登校の相談
              </Link>{" "}
              を、発達のご相談の全体は{" "}
              <Link href="/" className="text-[#3e7a52] underline underline-offset-4">
                こどもと家族の相談外来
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
                ひきこもりのご家庭は、外から見えません。相談する先が見つからないまま、親御さんが歳を重ね、家の中だけで時間が止まってしまう。それがいちばん心配です。
              </p>
              <p>
                この外来は、医療だけで何とかしようとは考えていません。家の中の安心を整えるところから始めて、訪問、地域の居場所、支援者のみなさんと手を分け合いながら、ご本人とご家族のまわりに、頼れる人と場所を少しずつ増やしていきます。大きな家族がひとつ増えた、くらいの気持ちで使ってもらえる場所でありたいと思っています。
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
              「ひきこもりのことで」の一言からで大丈夫です。ご家族だけでどうぞ。
            </p>
            <div className="mx-auto flex max-w-md flex-col items-stretch justify-center gap-3 sm:flex-row">
              <a
                href="/go/line/hikikomori"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-full bg-[#3e7a52] px-8 py-4 text-base font-bold text-white transition hover:brightness-110"
              >
                LINEで予約・相談
              </a>
              <a
                href="/go/web/hikikomori"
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
                href="/futoukou"
                className="underline underline-offset-4 hover:text-white/80"
              >
                不登校の相談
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

      <FixedCta lineUrl="/go/line/hikikomori" reserveUrl="/go/web/hikikomori" />
    </div>
  );
}
