import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { Button } from "@/components/ui/Button";

interface ReportPreviewProps {
  url: string;
  filename: string;
  onClose: () => void;
}

/**
 * Oluşturulan raporu uygulama içinde gösterir: PDF tarayıcının kendi görüntüleyicisiyle
 * gömülü bir çerçevede açılır. Açılır pencere engeline ya da "kaydet" iletişim kutusuna
 * takılmadan rapor doğrudan görüntülenir; indirmek isteyen kullanıcıya ayrı buton sunulur.
 */
export function ReportPreview({ url, filename, onClose }: ReportPreviewProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  useFocusTrap(panelRef, true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const openInNewTab = () => window.open(url, "_blank", "noopener,noreferrer");

  const download = () => {
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return createPortal(
    <div className="fixed inset-0 z-[100] flex animate-fade-in flex-col bg-slate-900/60 backdrop-blur-sm sm:p-4">
      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Rapor önizleme"
        className="relative flex min-h-0 flex-1 flex-col overflow-hidden border-line bg-surface shadow-pop outline-none sm:rounded-2xl sm:border"
      >
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-line bg-surface px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand">
              <FileText className="h-[18px] w-[18px]" />
            </span>
            <div className="min-w-0">
              <h2 className="truncate text-sm font-bold text-ink">Rapor Önizleme</h2>
              <p className="truncate text-xs text-muted">{filename}</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Button
              size="sm"
              variant="secondary"
              leftIcon={<ExternalLink className="h-4 w-4" />}
              onClick={openInNewTab}
              className="hidden sm:inline-flex"
            >
              Yeni sekmede aç
            </Button>
            <Button
              size="sm"
              variant="primary"
              leftIcon={<Download className="h-4 w-4" />}
              onClick={download}
            >
              İndir
            </Button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl p-2 text-muted transition hover:bg-surface-2 hover:text-ink"
              aria-label="Kapat"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </header>
        <div className="min-h-0 flex-1 bg-surface-2">
          <iframe title="Rapor PDF" src={url} className="h-full w-full border-0" />
        </div>
      </div>
    </div>,
    document.body,
  );
}
