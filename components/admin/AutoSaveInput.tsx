"use client";

import { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Check, Loader2 } from "lucide-react";

interface AutoSaveInputProps {
  contentKey: string;
  label: string;
  value: string;
  multiline?: boolean;
  onSaved?: () => void;
}

export default function AutoSaveInput({
  contentKey,
  label,
  value: initialValue,
  multiline = false,
  onSaved,
}: AutoSaveInputProps) {
  const [value, setValue] = useState(initialValue);
  const [status, setStatus] = useState<"idle" | "saving" | "saved">("idle");
  const timeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  function handleChange(newValue: string) {
    setValue(newValue);
    setStatus("idle");

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => save(newValue), 1000);
  }

  async function save(val: string) {
    setStatus("saving");
    await fetch("/api/content", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: contentKey, value: val }),
    });
    setStatus("saved");
    onSaved?.();
    setTimeout(() => setStatus("idle"), 2000);
  }

  const InputComponent = multiline ? Textarea : Input;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <Label>{label}</Label>
        {status === "saving" && (
          <span className="text-xs text-gray-400 flex items-center gap-1">
            <Loader2 size={12} className="animate-spin" /> Saving...
          </span>
        )}
        {status === "saved" && (
          <span className="text-xs text-green-500 flex items-center gap-1">
            <Check size={12} /> Saved
          </span>
        )}
      </div>
      <InputComponent
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        rows={multiline ? 3 : undefined}
      />
    </div>
  );
}
