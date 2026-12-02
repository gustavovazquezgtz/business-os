"use client";

import { useRef, useState } from "react";
import { Upload, FileText, CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";
import { getDict } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locale";

type Stage = "idle" | "uploading" | "analyzing" | "done";

interface UploadedDoc {
  name: string;
  sizeKB: number;
}

export function DealRoomClient({ lang = "en" }: { lang?: Locale }) {
  const t = getDict(lang).dealRoom;
  const [stage, setStage] = useState<Stage>("idle");
  const [docs, setDocs] = useState<UploadedDoc[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    const newDocs = Array.from(files).map((f) => ({ name: f.name, sizeKB: Math.round(f.size / 1024) }));
    setDocs((d) => [...d, ...newDocs]);
    setStage("uploading");
    setTimeout(() => setStage("analyzing"), 900);
    setTimeout(() => setStage("done"), 2600);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <Card>
        <CardHeader title={t.uploadDocuments} subtitle={t.uploadSubtitle} />
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleFiles(e.dataTransfer.files);
          }}
          onClick={() => inputRef.current?.click()}
          className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-panel-border py-10 cursor-pointer hover:border-accent/50 transition-colors"
        >
          <Upload size={22} className="text-text-tertiary" />
          <p className="text-sm text-text-secondary">{t.dragHere}</p>
          <p className="text-xs text-text-tertiary">{t.anyFileType}</p>
          <input ref={inputRef} type="file" multiple className="hidden" onChange={(e) => handleFiles(e.target.files)} />
        </div>

        <div className="mt-4">
          <div className="text-xs text-text-tertiary uppercase tracking-wide mb-2">{t.documentTypesLabel}</div>
          <div className="flex flex-wrap gap-1.5">
            {t.docTypes.map((dt) => (
              <Badge key={dt} tone="neutral">{dt}</Badge>
            ))}
          </div>
        </div>

        {docs.length > 0 && (
          <div className="mt-4 space-y-2 border-t border-panel-border pt-4">
            {docs.map((d, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-text-secondary">
                <FileText size={13} className="text-text-tertiary" />
                {d.name} <span className="text-text-tertiary">({d.sizeKB} KB)</span>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card>
        <CardHeader title={t.aiAnalysis} subtitle={stage === "done" ? t.preliminaryResults : t.waitingForDocuments} />
        {stage === "idle" && <p className="text-sm text-text-tertiary">{t.waitingHint}</p>}
        {(stage === "uploading" || stage === "analyzing") && (
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <Loader2 size={15} className="animate-spin text-accent" />
            {stage === "uploading" ? t.ingesting : t.analyzing}
          </div>
        )}
        {stage === "done" && (
          <div className={cn("space-y-4 fade-in-up")}>
            <div className="flex items-center gap-4">
              <div className="text-3xl font-numeric font-bold text-warning">62</div>
              <div>
                <div className="text-sm font-medium text-text-primary">{t.riskScore}</div>
                <div className="text-xs text-text-tertiary">{t.riskScoreCaption}</div>
              </div>
            </div>

            <div>
              <div className="text-xs text-text-tertiary uppercase tracking-wide mb-2 flex items-center gap-1.5">
                <AlertTriangle size={12} className="text-warning" /> {t.redFlags}
              </div>
              <ul className="text-sm text-text-secondary space-y-1">
                {t.redFlagItems.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-xs text-text-tertiary uppercase tracking-wide mb-2">{t.missingInformation}</div>
              <ul className="text-sm text-text-secondary space-y-1">
                {t.missingInfoItems.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-xs text-text-tertiary uppercase tracking-wide mb-2 flex items-center gap-1.5">
                <CheckCircle2 size={12} className="text-positive" /> {t.questionsForSeller}
              </div>
              <ul className="text-sm text-text-secondary space-y-1">
                {t.questionItems.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-panel-border flex items-center justify-between">
              <span className="text-xs text-text-tertiary">{t.preliminaryValuation}</span>
              <span className="font-numeric text-sm font-semibold text-text-primary">$4.1M – $5.4M</span>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
