import { notFound } from "next/navigation";
import { getContent, isLang } from "@/content";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Identities } from "@/components/Identities";
import { Vision } from "@/components/Vision";
import { Plans } from "@/components/Plans";
import { About } from "@/components/About";
import { Activities } from "@/components/Activities";
import { ReportIssue } from "@/components/ReportIssue";
import { Join } from "@/components/Join";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

// Re-check Facebook for new activities every 30 minutes.
export const revalidate = 1800;

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = getContent(lang);

  return (
    <>
      <Header nav={t.nav} ui={t.ui} profile={t.profile} switchLang={t.switchLang} />
      <main>
        <Hero t={t} />
        <Identities t={t} />
        <Vision t={t} />
        <Plans t={t} />
        <About t={t} />
        <Activities t={t} />
        <ReportIssue report={t.report} profile={t.profile} ui={t.ui} lang={t.lang} />
        <Join join={t.join} ui={t.ui} lang={t.lang} />
        <Contact contact={t.contact} profile={t.profile} ui={t.ui} lang={t.lang} />
      </main>
      <Footer t={t} />
    </>
  );
}
