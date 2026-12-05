import { useCallback, useEffect, useRef, useState } from "react";
import { BRAND } from "@/lib/constants";
import { useToast } from "@/store/ToastProvider";
import { buildReportHtml, buildReportPdf, type ReportOptions } from "@/lib/report";
import { ReportPreview } from "@/components/reports/ReportPreview";

/**
 * Rapor önizlemesini yönetir: PDF'i üretir ve uygulama içindeki modalda gösterir.
 * `modal` döndürülen öğe görünüme yerleştirilir; `preview(opts)` çağrısıyla rapor açılır.
 */
export function useReportPreview() {
  const toast = useToast();
  const [state, setState] = useState<{ url: string; filename: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const urlRef = useRef<string | null>(null);

  const close = useCallback(() => {
    if (urlRef.current) {
      URL.revokeObjectURL(urlRef.current);
      urlRef.current = null;
    }
    setState(null);
  }, []);

  // Bileşen sökülürken askıda kalan blob URL'ini serbest bırak.
  useEffect(
    () => () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    },
    [],
  );

  const preview = useCallback(
    async (opts: ReportOptions) => {
      if (busy) return;
      setBusy(true);
      const base = `${BRAND.full} - Alacak Borc Raporu`;
      try {
        let blob: Blob;
        let ext = "pdf";
        try {
          blob = await buildReportPdf(opts);
        } catch (pdfErr) {
          console.error("PDF üretilemedi, HTML raporuna düşülüyor:", pdfErr);
          blob = new Blob([buildReportHtml(opts)], { type: "text/html;charset=utf-8" });
          ext = "html";
        }
        const url = URL.createObjectURL(blob);
        if (urlRef.current) URL.revokeObjectURL(urlRef.current);
        urlRef.current = url;
        setState({ url, filename: `${base}.${ext}` });
      } catch (err) {
        console.error("Rapor oluşturulamadı:", err);
        toast.error("Rapor oluşturulamadı", "Beklenmeyen bir hata oluştu, lütfen tekrar deneyin.");
      } finally {
        setBusy(false);
      }
    },
    [busy, toast],
  );

  const modal = state ? (
    <ReportPreview url={state.url} filename={state.filename} onClose={close} />
  ) : null;

  return { preview, busy, modal };
}
