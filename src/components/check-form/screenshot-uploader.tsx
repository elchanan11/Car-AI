"use client";

import Image from "next/image";
import { ImagePlusIcon, XIcon } from "lucide-react";
import { useState } from "react";
import {
  MAX_SCREENSHOT_BYTES,
  MAX_SCREENSHOTS,
  SCREENSHOT_TYPES,
} from "@/lib/check-request/schema";

export type Screenshot = { id: string; file: File; previewUrl: string };

export function ScreenshotUploader({
  screenshots,
  onChange,
}: {
  screenshots: Screenshot[];
  onChange: (screenshots: Screenshot[]) => void;
}) {
  const [problems, setProblems] = useState<string[]>([]);
  const isFull = screenshots.length >= MAX_SCREENSHOTS;

  function addFiles(files: File[]) {
    const nextProblems: string[] = [];
    const valid = files.filter((file) => {
      if (!SCREENSHOT_TYPES.includes(file.type)) {
        nextProblems.push(`${file.name}: אפשר לצרף רק JPG, PNG או WebP`);
        return false;
      }
      if (file.size === 0 || file.size > MAX_SCREENSHOT_BYTES) {
        nextProblems.push(`${file.name}: התמונה ריקה או גדולה מ-5MB`);
        return false;
      }
      return true;
    });

    const free = MAX_SCREENSHOTS - screenshots.length;
    if (valid.length > free) {
      nextProblems.push(`אפשר לצרף עד ${MAX_SCREENSHOTS} תמונות. השאר לא נוספו`);
    }

    setProblems(nextProblems);
    onChange([
      ...screenshots,
      ...valid.slice(0, free).map((file) => ({
        id: crypto.randomUUID(),
        file,
        previewUrl: URL.createObjectURL(file),
      })),
    ]);
  }

  function remove(id: string) {
    setProblems([]);
    onChange(screenshots.filter((screenshot) => screenshot.id !== id));
  }

  return (
    <div className="space-y-3">
      <p id="screenshots-label" className="font-semibold">
        צילומי מסך של המודעה
      </p>
      <label
        className={`relative flex min-h-24 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-input bg-card p-4 text-center has-focus-visible:ring-3 has-focus-visible:ring-ring/50 ${isFull ? "opacity-60" : "cursor-pointer hover:bg-accent"}`}
      >
        <ImagePlusIcon aria-hidden className="size-6 text-primary" />
        <span className="font-semibold">
          {isFull ? "צורפו 5 תמונות" : "לבחירת תמונות"}
        </span>
        <span id="screenshots-hint" className="text-sm text-muted-foreground">
          עד {MAX_SCREENSHOTS} תמונות, 5MB לתמונה. JPG, PNG או WebP
        </span>
        <input
          type="file"
          multiple
          disabled={isFull}
          accept={SCREENSHOT_TYPES.join(",")}
          aria-labelledby="screenshots-label"
          aria-describedby="screenshots-hint"
          className="sr-only"
          onChange={(event) => {
            addFiles(Array.from(event.target.files ?? []));
            event.target.value = "";
          }}
        />
      </label>

      <div role="alert" className="text-sm font-medium text-destructive">
        {problems.map((problem, index) => (
          <p key={index}>{problem}</p>
        ))}
      </div>

      {screenshots.length > 0 && (
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5">
          {screenshots.map(({ id, file, previewUrl }) => (
            <li key={id} className="relative">
              <Image
                src={previewUrl}
                alt={file.name}
                width={160}
                height={160}
                unoptimized
                onLoad={() => URL.revokeObjectURL(previewUrl)}
                className="aspect-square w-full rounded-lg border object-cover"
              />
              <button
                type="button"
                aria-label={`הסרת ${file.name}`}
                onClick={() => remove(id)}
                className="absolute end-1 top-1 grid size-8 place-items-center rounded-full bg-graphite text-white outline-none focus-visible:ring-3 focus-visible:ring-ring"
              >
                <XIcon aria-hidden className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
