"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Edit2, X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
  type: string;
  order: number;
  active: boolean;
}

export default function FeaturesPage() {
  const [features, setFeatures] = useState<Feature[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState({ title: "", description: "", icon: "", type: "hirer" });
  const [showAdd, setShowAdd] = useState(false);

  useEffect(() => {
    loadFeatures();
  }, []);

  async function loadFeatures() {
    const data = await fetch("/api/features").then((r) => r.json());
    setFeatures(Array.isArray(data) ? data : []);
    setLoading(false);
  }

  async function addFeature(type: string) {
    if (!form.title.trim()) return;
    await fetch("/api/features", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, type }),
    });
    setForm({ title: "", description: "", icon: "", type: "hirer" });
    setShowAdd(false);
    await loadFeatures();
    toast.success("Feature added");
  }

  async function updateFeature(feature: Feature) {
    await fetch("/api/features", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(feature),
    });
    setEditing(null);
    await loadFeatures();
    toast.success("Feature updated");
  }

  async function deleteFeature(id: string) {
    if (!confirm("Delete this feature?")) return;
    await fetch(`/api/features?id=${id}`, { method: "DELETE" });
    await loadFeatures();
    toast.success("Feature deleted");
  }

  function renderFeatureList(type: string) {
    const filtered = features.filter((f) => f.type === type);

    return (
      <div className="space-y-3">
        {filtered.map((feat) => (
          <div
            key={feat.id}
            className="bg-white rounded-xl border border-gray-200 p-4 group"
          >
            {editing === feat.id ? (
              <div className="space-y-3">
                <Input
                  defaultValue={feat.title}
                  placeholder="Title"
                  onChange={(e) => (feat.title = e.target.value)}
                />
                <Textarea
                  defaultValue={feat.description}
                  placeholder="Description"
                  onChange={(e) => (feat.description = e.target.value)}
                />
                <Input
                  defaultValue={feat.icon}
                  placeholder="Icon name (e.g. FileText)"
                  onChange={(e) => (feat.icon = e.target.value)}
                />
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => updateFeature(feat)}>
                    <Check size={14} className="mr-1" /> Save
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setEditing(null)}
                  >
                    <X size={14} className="mr-1" /> Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-gray-100 px-2 py-0.5 rounded font-mono">
                      {feat.icon}
                    </span>
                    <h3 className="font-semibold">{feat.title}</h3>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    {feat.description}
                  </p>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setEditing(feat.id)}
                  >
                    <Edit2 size={14} />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-red-500"
                    onClick={() => deleteFeature(feat.id)}
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="text-center py-8 text-gray-400">No features yet</p>
        )}
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Features</h1>
          <p className="text-gray-500 text-sm mt-1">
            Manage the &quot;How it works&quot; steps for hirers and talents
          </p>
        </div>
        <Button onClick={() => setShowAdd(!showAdd)}>
          <Plus size={16} className="mr-1" /> Add Feature
        </Button>
      </div>

      {showAdd && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6 space-y-4">
          <h3 className="font-semibold">New Feature</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label>Title</Label>
              <Input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Feature title"
              />
            </div>
            <div>
              <Label>Icon</Label>
              <Input
                value={form.icon}
                onChange={(e) => setForm({ ...form, icon: e.target.value })}
                placeholder="Lucide icon name"
              />
            </div>
          </div>
          <div>
            <Label>Description</Label>
            <Textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Feature description"
            />
          </div>
          <div className="flex gap-2">
            <Button onClick={() => addFeature("hirer")}>
              Add as Hirer Step
            </Button>
            <Button variant="outline" onClick={() => addFeature("talent")}>
              Add as Talent Step
            </Button>
          </div>
        </div>
      )}

      <Tabs defaultValue="hirer">
        <TabsList className="mb-6">
          <TabsTrigger value="hirer">For Hirers</TabsTrigger>
          <TabsTrigger value="talent">For Talent</TabsTrigger>
        </TabsList>
        <TabsContent value="hirer">{renderFeatureList("hirer")}</TabsContent>
        <TabsContent value="talent">{renderFeatureList("talent")}</TabsContent>
      </Tabs>
    </div>
  );
}
