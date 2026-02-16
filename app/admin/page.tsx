"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { FileText, ImageIcon, Grid3X3, Zap } from "lucide-react";

export default function AdminDashboard() {
  const { data: session } = useSession();
  const [stats, setStats] = useState({
    categories: 0,
    features: 0,
    media: 0,
    content: 0,
  });

  useEffect(() => {
    async function loadStats() {
      const [cats, feats, media, content] = await Promise.all([
        fetch("/api/categories").then((r) => r.json()),
        fetch("/api/features").then((r) => r.json()),
        fetch("/api/upload").then((r) => r.json()),
        fetch("/api/content").then((r) => r.json()),
      ]);
      setStats({
        categories: Array.isArray(cats) ? cats.length : 0,
        features: Array.isArray(feats) ? feats.length : 0,
        media: Array.isArray(media) ? media.length : 0,
        content: typeof content === "object" ? Object.keys(content).length : 0,
      });
    }
    loadStats();
  }, []);

  const cards = [
    { label: "Content Keys", value: stats.content, icon: FileText, color: "bg-blue-50 text-blue-600" },
    { label: "Media Files", value: stats.media, icon: ImageIcon, color: "bg-green-50 text-green-600" },
    { label: "Categories", value: stats.categories, icon: Grid3X3, color: "bg-purple-50 text-purple-600" },
    { label: "Features", value: stats.features, icon: Zap, color: "bg-orange-50 text-orange-600" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">
          Welcome back, {session?.user?.name || "Admin"}
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-white rounded-xl p-6 border border-gray-200"
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${card.color}`}>
                <Icon size={20} />
              </div>
              <p className="text-2xl font-bold">{card.value}</p>
              <p className="text-sm text-gray-500">{card.label}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-8 bg-white rounded-xl p-6 border border-gray-200">
        <h2 className="font-semibold mb-4">Quick Actions</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          <a
            href="/admin/content"
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center"
          >
            <FileText className="mx-auto mb-2" size={24} />
            <p className="text-sm font-medium">Edit Content</p>
          </a>
          <a
            href="/admin/media"
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center"
          >
            <ImageIcon className="mx-auto mb-2" size={24} />
            <p className="text-sm font-medium">Upload Media</p>
          </a>
          <a
            href="/admin/categories"
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center"
          >
            <Grid3X3 className="mx-auto mb-2" size={24} />
            <p className="text-sm font-medium">Manage Categories</p>
          </a>
        </div>
      </div>
    </div>
  );
}
