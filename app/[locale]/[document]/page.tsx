import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { brand, phone, whatsapp } from "@/lib/site";
import LanguageSwitcher from "@/components/LanguageSwitcher";

type Props = { params: Promise<{ locale: string; document: string }> };

export function generateStaticParams() {
  return [{ document: "privacy" }, { document: "terms" }];
}

async function documentParams(params: Props["params"]) {
  const { locale, document } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  if (document !== "privacy" && document !== "terms") notFound();
  return { locale, document } as const;
}

export async function generateMetadata({ params }: Props) {
  const { locale, document } = await documentParams(params);
  return pageMetadata(locale, `/${document}`);
}

export default async function DocumentPage({ params }: Props) {
  const { locale, document } = await documentParams(params);
  setRequestLocale(locale);
  const t = await getTranslations({ locale });
  const privacy = document === "privacy";
  const other = privacy ? "terms" : "privacy";
  const sections = privacy ? ["collection", "delivery", "retention", "rights"] : ["quotes", "ownership", "usage"];
  return (
    <div className="mx-auto min-h-screen max-w-3xl px-5 pb-16 sm:px-8">
      <header className="flex items-center justify-between gap-4 border-b border-white/10 py-6">
        <Link href="/" className="font-bold text-violet-300">ODS · {t("Navbar.home")}</Link>
        <LanguageSwitcher />
      </header>
      <main className="space-y-9 py-12">
        <div>
          <p className="mb-4 text-sm text-violet-300">{brand} · {t("Footer.country")}</p>
          <h1 className="text-3xl font-bold sm:text-5xl">{t("Legal." + document)}</h1>
          <p className="mt-5 leading-8 text-gray-300">{t("Legal." + document + "Description")}</p>
        </div>
        {sections.map(key => (
          <section key={key}>
            <h2 className="text-xl font-bold">{t("Legal." + key)}</h2>
            <p className="mt-2 leading-8 text-gray-300">{t("Legal." + key + "Text")}</p>
            {key === "rights" && (
              <a href="https://www.cndp.ma/" className="mt-2 inline-block text-violet-300 underline">
                CNDP · {t("Footer.country")}
              </a>
            )}
          </section>
        ))}
        <section>
          <h2 className="text-xl font-bold">{t("Footer.touch")}</h2>
          <p className="mt-2">Lahcen Ouali · {brand}</p>
          <a href={whatsapp} className="inline-block py-3 text-violet-300 underline">
            WhatsApp · <bdi dir="ltr">{phone}</bdi>
          </a>
        </section>
      </main>
      <Link href={`/${other}`} className="text-violet-300 underline">{t("Legal." + other)}</Link>
    </div>
  );
}
