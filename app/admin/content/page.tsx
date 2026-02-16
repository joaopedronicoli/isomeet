"use client";

import { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AutoSaveInput from "@/components/admin/AutoSaveInput";

const sections = {
  hero: [
    { key: "hero_title", label: "Title", multiline: false },
    { key: "hero_subtitle", label: "Subtitle", multiline: true },
    { key: "hero_cta", label: "CTA Button Text", multiline: false },
    { key: "hero_cta_link", label: "CTA Link", multiline: false },
    { key: "stats_creatives", label: "Stats Number", multiline: false },
    { key: "stats_label", label: "Stats Label", multiline: false },
  ],
  why: [
    { key: "why_title", label: "Section Title", multiline: false },
    { key: "why_card1_title", label: "Card 1 Title", multiline: false },
    { key: "why_card1_desc", label: "Card 1 Description", multiline: true },
    { key: "why_card2_title", label: "Card 2 Title", multiline: false },
    { key: "why_card2_desc", label: "Card 2 Description", multiline: true },
    { key: "why_card3_title", label: "Card 3 Title", multiline: false },
    { key: "why_card3_desc", label: "Card 3 Description", multiline: true },
  ],
  who: [
    { key: "who_title", label: "Section Title", multiline: false },
    { key: "who_subtitle", label: "Subtitle", multiline: true },
  ],
  features: [
    { key: "features_title", label: "Section Title", multiline: false },
    { key: "features_subtitle", label: "Subtitle", multiline: true },
  ],
  footer: [
    { key: "footer_email", label: "Email", multiline: false },
    { key: "footer_company", label: "Company Name", multiline: false },
    { key: "footer_location", label: "Location", multiline: false },
    { key: "footer_instagram", label: "Instagram URL", multiline: false },
    { key: "reserve_price", label: "Reserve Price", multiline: false },
    { key: "reserve_label", label: "Reserve Label", multiline: false },
  ],
};

export default function ContentPage() {
  const [content, setContent] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/content")
      .then((r) => r.json())
      .then((data) => {
        setContent(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-400">Loading content...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Content Editor</h1>
        <p className="text-gray-500 text-sm mt-1">
          Edit site content. Changes auto-save after 1 second.
        </p>
      </div>

      <Tabs defaultValue="hero">
        <TabsList className="mb-6">
          <TabsTrigger value="hero">Hero</TabsTrigger>
          <TabsTrigger value="why">Why Section</TabsTrigger>
          <TabsTrigger value="who">Who Section</TabsTrigger>
          <TabsTrigger value="features">Features</TabsTrigger>
          <TabsTrigger value="footer">Footer</TabsTrigger>
        </TabsList>

        {Object.entries(sections).map(([tab, fields]) => (
          <TabsContent key={tab} value={tab}>
            <div className="bg-white rounded-xl p-6 border border-gray-200 space-y-6">
              {fields.map((field) => (
                <AutoSaveInput
                  key={field.key}
                  contentKey={field.key}
                  label={field.label}
                  value={content[field.key] || ""}
                  multiline={field.multiline}
                />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
