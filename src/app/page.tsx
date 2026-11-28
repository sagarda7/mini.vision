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

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Identities />
        <Vision />
        <Plans />
        <About />
        <Activities />
        <ReportIssue />
        <Join />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
