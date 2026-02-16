import { prisma } from "@/lib/db";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import WhySection from "@/components/site/WhySection";
import WhoSection from "@/components/site/WhoSection";
import FeaturesSection from "@/components/site/FeaturesSection";
import Footer from "@/components/site/Footer";

async function getContent() {
  const contents = await prisma.siteContent.findMany();
  const map: Record<string, string> = {};
  contents.forEach((c) => {
    map[c.key] = c.value;
  });
  return map;
}

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const content = await getContent();
  const categories = await prisma.category.findMany({
    where: { active: true },
    orderBy: { order: "asc" },
  });
  const hirerFeatures = await prisma.feature.findMany({
    where: { active: true, type: "hirer" },
    orderBy: { order: "asc" },
  });
  const talentFeatures = await prisma.feature.findMany({
    where: { active: true, type: "talent" },
    orderBy: { order: "asc" },
  });
  const slides = await prisma.heroSlide.findMany({
    where: { active: true },
    orderBy: { order: "asc" },
  });

  return (
    <main>
      <Header />
      <Hero
        title={content.hero_title || "Meet. Collaborate. Hire. Finally, all in one place."}
        subtitle={content.hero_subtitle || "Instantly connect, collaborate, and work with verified talents."}
        cta={content.hero_cta || "Reserve My Spot"}
        ctaLink={content.hero_cta_link || "#reserve"}
        stats={content.stats_creatives || "5,000+"}
        statsLabel={content.stats_label || "creatives in beta"}
        slides={slides}
      />
      <WhySection
        title={content.why_title || "Because creative work shouldn't be this complicated"}
        cards={[
          {
            title: content.why_card1_title || "One Place for Everything",
            description: content.why_card1_desc || "",
          },
          {
            title: content.why_card2_title || "Fair, Friction-Free Booking",
            description: content.why_card2_desc || "",
          },
          {
            title: content.why_card3_title || "A Community You Can Trust",
            description: content.why_card3_desc || "",
          },
        ]}
      />
      <WhoSection
        title={content.who_title || "Who is ISO Meet for?"}
        subtitle={content.who_subtitle || "Whether you're hiring or looking for work, ISO Meet brings creatives together."}
        categories={categories}
      />
      <FeaturesSection
        title={content.features_title || "How it works"}
        subtitle={content.features_subtitle || "Simple steps to get started."}
        hirerFeatures={hirerFeatures}
        talentFeatures={talentFeatures}
      />
      <Footer
        email={content.footer_email || "hello@isomeet.com"}
        company={content.footer_company || "6 Superb Studios"}
        location={content.footer_location || "Texas, US"}
        instagram={content.footer_instagram || "https://instagram.com/iso.meet"}
      />
    </main>
  );
}
