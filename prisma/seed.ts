import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash("admin123", 12);
  await prisma.user.upsert({
    where: { email: "admin@isomeet.com" },
    update: {},
    create: {
      email: "admin@isomeet.com",
      password: hashedPassword,
      name: "Admin",
      role: "admin",
    },
  });

  // Site content
  const contents = [
    { key: "hero_title", value: "Meet. Collaborate. Hire. Finally, all in one place." },
    { key: "hero_subtitle", value: "Instantly connect, collaborate, and work with verified talents — all in one seamless space." },
    { key: "hero_cta", value: "Reserve My Spot" },
    { key: "hero_cta_link", value: "#reserve" },
    { key: "why_title", value: "Because creative work shouldn't be this complicated" },
    { key: "why_card1_title", value: "One Place for Everything" },
    { key: "why_card1_desc", value: "Stop juggling between DMs, emails, and apps. ISO Meet consolidates communication, booking, and payments into one seamless experience." },
    { key: "why_card2_title", value: "Fair, Friction-Free Booking" },
    { key: "why_card2_desc", value: "Transparent pricing, no hidden fees. Book talent instantly with clear rates and secure transactions." },
    { key: "why_card3_title", value: "A Community You Can Trust" },
    { key: "why_card3_desc", value: "Every creative is verified. Ratings and reviews help you find the perfect match with confidence." },
    { key: "who_title", value: "Who is ISO Meet for?" },
    { key: "who_subtitle", value: "Whether you're hiring or looking for work, ISO Meet brings creatives together." },
    { key: "features_title", value: "How it works" },
    { key: "features_subtitle", value: "Simple steps to get started, whether you're hiring or offering your talent." },
    { key: "footer_email", value: "hello@isomeet.com" },
    { key: "footer_company", value: "6 Superb Studios" },
    { key: "footer_location", value: "Texas, US" },
    { key: "footer_instagram", value: "https://instagram.com/iso.meet" },
    { key: "stats_creatives", value: "5,000+" },
    { key: "stats_label", value: "creatives in beta" },
    { key: "reserve_price", value: "$10" },
    { key: "reserve_label", value: "VIP advance access" },
  ];

  for (const content of contents) {
    await prisma.siteContent.upsert({
      where: { key: content.key },
      update: { value: content.value },
      create: content,
    });
  }

  // Categories
  const categories = [
    "Photographers", "Models", "Videographers", "Hair Stylists",
    "Content Creators", "Marketing Professionals", "Makeup Artists",
    "Music Talents", "Influencers", "Actors", "Photo Editors",
    "Brand Specialists", "Drone Operators", "Food Specialists",
    "Florists", "Video Content Creators", "Stylists", "Dancers",
    "Directors", "Producers",
  ];

  for (let i = 0; i < categories.length; i++) {
    await prisma.category.upsert({
      where: { id: `cat-${i}` },
      update: {},
      create: {
        id: `cat-${i}`,
        name: categories[i],
        icon: "Users",
        order: i,
        active: true,
      },
    });
  }

  // Features - Hirer
  const hirerFeatures = [
    { title: "Create a Project", description: "Define your creative needs, set a budget, and post your project for the right talent to find.", icon: "FileText" },
    { title: "Hire Talent", description: "Browse verified profiles, compare portfolios, and hire the perfect creative for your project.", icon: "UserCheck" },
    { title: "Communicate", description: "Chat, share files, and collaborate in real-time — all within the platform.", icon: "MessageCircle" },
    { title: "Trust via Ratings", description: "Leave and read honest reviews to build a trustworthy creative community.", icon: "Star" },
  ];

  for (let i = 0; i < hirerFeatures.length; i++) {
    await prisma.feature.upsert({
      where: { id: `feat-hirer-${i}` },
      update: {},
      create: {
        id: `feat-hirer-${i}`,
        ...hirerFeatures[i],
        type: "hirer",
        order: i,
        active: true,
      },
    });
  }

  // Features - Talent
  const talentFeatures = [
    { title: "Become a Talent", description: "Create your profile, showcase your portfolio, and set your rates to attract clients.", icon: "UserPlus" },
    { title: "Find Work", description: "Discover projects that match your skills and apply with a single click.", icon: "Search" },
    { title: "Collaborate", description: "Work seamlessly with clients using built-in tools for communication and file sharing.", icon: "Users" },
    { title: "Monetize Your Skills", description: "Get paid securely and on time for every project you complete.", icon: "DollarSign" },
  ];

  for (let i = 0; i < talentFeatures.length; i++) {
    await prisma.feature.upsert({
      where: { id: `feat-talent-${i}` },
      update: {},
      create: {
        id: `feat-talent-${i}`,
        ...talentFeatures[i],
        type: "talent",
        order: i,
        active: true,
      },
    });
  }

  console.log("Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
