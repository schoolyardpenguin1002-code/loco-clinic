import type { Metadata } from "next";
import Link from "next/link";
import BotanicalArt from "../../components/site/BotanicalArt";
import FixedCta from "../../components/site/FixedCta";
import GairaiHeader from "../../components/site/GairaiHeader";
import SlowReveal from "../../components/SlowReveal";

export const metadata: Metadata = {
  title: {
    absolute:
      "高崎市の心療内科をお探しの方へ｜ロコクリニック こころとくらしの相談外来",
  },
  description:
    "群馬県高崎市で心療内科をお探しの方へ。ロコクリニック（高崎問屋町駅 徒歩8分）は保険診療・完全予約制の心療内科外来です。初診からオンライン診療に対応し、外来の枠は毎日20時まで。院長は産業医の経験があり、休職の診断書や復職時の職場調整まで一続きで支援します。",
  openGraph: {
    title: "高崎市の心療内科をお探しの方へ｜ロコクリニック",
    description:
      "高崎問屋町駅 徒歩8分。初診からオンライン対応、毎日20時まで。保険診療・完全予約制の心療内科外来です。",
    url: "https://www.lococlinic.com/mental/takasaki",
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
      href="/go/line/takasaki"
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
      href="/go/web/takasaki"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block rounded-full border border-[#3e7a52] px-12 py-5 text-[15.5px] font-bold tracking-[0.1em] text-[#3e7a52] transition hover:bg-[#3e7a52]/10"
    >
      {label}
    </a>
  );
}

const NAV = [
  { name: "こんな探し方の方へ", href: "#concerns" },
  { name: "この外来でできること", href: "#about" },
  { name: "通い方", href: "#access" },
  { name: "費用", href: "#price" },
  { name: "受診の流れ", href: "#flow" },
  { name: "よくある質問", href: "#faq" },
];

export default function MentalTakasakiPage() {
  return (
    <div className="price-page min-h-screen w-full bg-[#fffbf6] text-[#70645c]">
      <GairaiHeader
        subtitle="こころとくらしの相談外来｜高崎問屋町の心療内科"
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
            TAKASAKI, GUNMA
          </p>
          <h1
            className="text-[clamp(26px,4vw,40px)] font-light leading-[1.9] tracking-[0.14em]"
            style={SERIF}
          >
            <span className="inline-block">高崎で、心療内科を</span>
            <span className="inline-block">探している方へ。</span>
          </h1>
          <p className="mx-auto mt-8 max-w-xl text-base font-light leading-loose text-[#70645c]">
            ロコクリニックは、高崎問屋町駅から徒歩8分の心療内科外来です。
            <br />
            初診からオンラインでも受診でき、外来の枠は毎日20時まであります。
          </p>
          <p className="mt-8 text-[13.5px] tracking-[0.2em] text-[#8a7a55]">
            保険診療｜完全予約制｜オンライン診療対応
          </p>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <LineButton />
            <ReserveButton />
          </div>
        </section>

        {/* 2. こんな探し方をしていませんか */}
        <section
          id="concerns"
          className="px-6"
          style={{ paddingTop: "120px", paddingBottom: "120px" }}
        >
          <div className="mx-auto w-full max-w-3xl">
            <Heading en="CONCERNS">こんな探し方を、していませんか</Heading>
            <ul className="space-y-4 border-y border-[#e8e2d8] py-10 text-[15.5px] font-light leading-[2] text-[#70645c]">
              {[
                "「心療内科 高崎」で検索して、どこに行けばいいのか決めかねている",
                "受診したい気持ちはあるが、初診の予約がだいぶ先になりそうで迷っている",
                "平日の日中に、通院の時間が取れない",
                "通院しているところを、知り合いに見られたくない",
                "仕事を休むか迷っていて、診断書のことも気になっている",
                "そもそも心療内科でいいのか、内科なのか、わからない",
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
              このページには、当院でできることを、
              <br className="hidden sm:block" />
              探している方の目線でまとめました。
              <br />
              合いそうなら、ご相談ください。合わなければ、
              <br className="hidden sm:block" />
              ほかの医療機関を選ぶ材料にしていただいて構いません。
            </p>
          </div>
        </section>

        {/* 3. この外来でできること */}
        <section
          id="about"
          className="bg-white px-6"
          style={{ paddingTop: "120px", paddingBottom: "120px" }}
        >
          <div className="mx-auto w-full max-w-2xl">
            <Heading en="ABOUT">この外来でできること</Heading>
            <div className="font-light leading-[2.1]">
              <p>
                ロコクリニックの「こころとくらしの相談外来」は、高崎市浜尻町にある保険診療の心療内科外来です。完全予約制で、待合室が混み合うことはほとんどありません。外来の枠は毎日10時から20時まで。仕事帰りの夕方にも受診していただけます。
              </p>
              <p>
                初診から、オンラインでも受けられます。調子が悪い時期ほど、クリニックまで行くこと自体が負担になります。スマートフォンがあればご自宅から受診でき、お薬が必要な場合は、ご自宅近くの薬局で受け取れるよう処方箋を送付します。ポストに届く配送も選べます。高崎市内の方はもちろん、前橋や県内各地、県外にお住まいの方からのご相談もお受けしています。
              </p>
              <p>
                院長は医師として診療のかたわら、産業医として企業の側から働く人の不調と復職に関わってきました。休職のときは、職場に余計な情報を渡さず、必要なことだけが伝わる診断書を。復職のときは、残業の制限や業務内容の調整など、職場が動ける配慮の内容を、ご本人と相談しながらお書きします。傷病手当金の書類にも対応しています。
              </p>
              <p>
                診療の進め方は、薬より先に、眠りと食事と生活のリズムから。お薬が必要なときは、理由をご説明したうえで、少なく・短くを心がけます。
              </p>
            </div>
            <p className="mt-10 text-center text-[14px] font-light">
              <Link
                href="/mental"
                className="text-[#3e7a52] underline underline-offset-4"
              >
                この外来の考え方について、くわしくはこちら →
              </Link>
            </p>
          </div>
        </section>

        {/* 4. 通い方 */}
        <section
          id="access"
          className="px-6"
          style={{ paddingTop: "120px", paddingBottom: "120px" }}
        >
          <div className="mx-auto w-full max-w-2xl">
            <Heading en="ACCESS">高崎での通い方</Heading>
            <p className="font-light leading-[2.1]">
              来院とオンラインの、どちらでも受診できます。はじめはオンラインで、落ち着いてきたら来院で、という組み合わせも可能です。症状や経過によっては、対面での診察をお願いすることがあります。
            </p>
            <dl className="mt-12 border-y border-[#e8e2d8]">
              {[
                [
                  "住所",
                  "〒370-0005 群馬県高崎市浜尻町209-5（高崎問屋町駅 徒歩8分）",
                ],
                ["外来の枠", "毎日 10:00〜20:00（完全予約制・日時はLINEでご相談ください）"],
                ["形式", "オンライン診療・来院のどちらも可能です"],
                ["電話", "027-395-0443（受付時間内）"],
                ["予約", "LINEからのご予約が確実です"],
              ].map(([k, v], i) => (
                <div
                  key={i}
                  className={`flex flex-col gap-1 py-6 sm:flex-row ${
                    i > 0 ? "border-t border-[#e8e2d8]" : ""
                  }`}
                >
                  <dt className="w-32 flex-none text-[14.5px]" style={SERIF}>
                    {k}
                  </dt>
                  <dd className="text-[15px] font-light leading-[2] text-[#70645c]">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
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
              保険診療です。自由診療のカウンセリング料などはありません。
            </p>
            <div className="mt-12 border-y border-[#e8e2d8]">
              {[
                ["初診（オンライン）", "3割負担で 800円ほど"],
                ["再診（オンライン）", "3割負担で 300〜800円ほど（処方の内容により変わります）"],
                ["診断書などの文書料", "文書の種類により別途いただきます"],
              ].map(([k, v], i) => (
                <div
                  key={k}
                  className={`flex flex-col gap-1 py-7 sm:flex-row sm:items-baseline sm:justify-between ${
                    i > 0 ? "border-t border-[#e8e2d8]" : ""
                  }`}
                >
                  <span className="text-[15.5px]" style={SERIF}>
                    {k}
                  </span>
                  <span className="text-[15px] font-light text-[#70645c]">
                    {v}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center text-[13px] font-light leading-loose text-[#8a7a55]">
              処方や検査の内容により前後します。
              <br />
              各種公費負担医療・子ども医療費助成もご利用いただけます。制度のご相談は診察時にどうぞ。
            </p>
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
                  t: "LINEでひとこと",
                  d: "「眠れていない」だけでも大丈夫です。予約枠と初診までの流れをご案内します。受診するかどうかは、それから決めていただけます。ご予約は、こちらからの返信をもって確定します。",
                },
                {
                  n: "02",
                  t: "初診",
                  d: "お話をゆっくり伺います。オンラインでも、来院でも受けられます。仕事帰りの夕方の枠を用意しています。",
                },
                {
                  n: "03",
                  t: "続ける",
                  d: "再診はオンライン中心で、通院の負担を小さくします。休職中の方は、書類の更新と生活の立て直しを並行して進めます。",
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
                  "初診は、どのくらい先になりますか",
                  "時期により変わるため、LINEで最新の空き枠をご案内しています。完全予約制のため、日時を決めてのご案内になります。まずは一言お送りください。",
                ],
                [
                  "高崎市外に住んでいますが、受診できますか",
                  "できます。オンライン診療は、群馬県内・県外を問わずご利用いただけます。来院での受診ももちろん可能です。",
                ],
                [
                  "紹介状は必要ですか",
                  "紹介状がなくても受診できます。すでに通院中の医療機関がある方は、お薬手帳など経過のわかるものをお持ちいただけるとスムーズです。",
                ],
                [
                  "会社に知られずに受診できますか",
                  "できます。医療機関からお勤め先に連絡することはありません。診断書が必要になった場合にはじめて、何をどう伝えるかをご本人と相談して決めます。",
                ],
                [
                  "診断書は、すぐに書いてもらえますか",
                  "診察のうえ必要と判断した場合、診断書は速やかにお書きします。書類のために何度も通っていただくような運用はしません。傷病手当金の書類にも対応しています。",
                ],
                [
                  "薬を飲みたくないのですが、受診してもいいですか",
                  "はい。この外来は、薬より先に生活を整えることから始めます。薬を使う場合も、理由をご説明したうえで、少なく・短くを心がけます。いま飲んでいる薬を減らしたい、というご相談もお受けします。",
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
              不眠・眠りのご相談は{" "}
              <Link
                href="/mental/sleep"
                className="text-[#3e7a52] underline underline-offset-4"
              >
                不眠・眠りの相談
              </Link>{" "}
              を、お子さんの発達・不登校のご相談は{" "}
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
                診察室の中でできることは、実はそれほど多くありません。薬を出すことよりも、眠れているか、食べられているか、困りごとを誰かと分け合えているか。そこが整っていくときに、人は回復していきます。だからこの外来では、診察で食事や眠りの話をたくさんします。
              </p>
              <p>
                そして、困りごとのすべてを医療だけで抱え込もうとはしません。職場との調整、看護師のご自宅訪問、地域の相談先や居場所。あなたの毎日を支えてくれる人や場所に、診察室からつないでいきます。調子を崩したときだけでなく、崩さないための相談も含めて、大きな家族のように頼ってもらえる場所でありたいと思っています。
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
              迷っている段階からで大丈夫です。まずは一言、お聞かせください。
            </p>
            <div className="mx-auto flex max-w-md flex-col items-stretch justify-center gap-3 sm:flex-row">
              <a
                href="/go/line/takasaki"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-full bg-[#3e7a52] px-8 py-4 text-base font-bold text-white transition hover:brightness-110"
              >
                LINEで予約・相談
              </a>
              <a
                href="/go/web/takasaki"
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
                href="/mental"
                className="underline underline-offset-4 hover:text-white/80"
              >
                こころとくらしの相談外来
              </Link>
              <span className="mx-3">|</span>
              <Link href="/" className="underline underline-offset-4 hover:text-white/80">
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

      <FixedCta lineUrl="/go/line/takasaki" reserveUrl="/go/web/takasaki" />
    </div>
  );
}
