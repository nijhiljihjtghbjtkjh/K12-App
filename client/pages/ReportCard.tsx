import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

const PHOTO_URL = "https://cdn.builder.io/api/v1/image/assets%2F143921f1af8a425fb2590ed4b35f9a59%2F9495cd48884843b99d4ea68e578a9109?format=webp&width=800";
const LOGO_URL = "https://cdn.builder.io/api/v1/image/assets%2F143921f1af8a425fb2590ed4b35f9a59%2Fceb3a86c093c4c4792cc50a38573398b?format=webp&width=200";

export default function ReportCard() {
  const [downloading, setDownloading] = useState(false);
  const fileUrl = "/api/report-card";

  const handleDownload = async () => {
    try {
      setDownloading(true);
      const res = await fetch(fileUrl);
      if (!res.ok) throw new Error("Failed to download");
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "report-card.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="rounded-lg border border-border bg-card p-0 text-center">
        <div className="mt-4 overflow-hidden">
          <img src={PHOTO_URL} alt="Student" className="mx-auto h-auto w-full max-w-full select-none object-cover" />
        </div>
        <div className="px-6 pb-8 pt-4">
          <h1 className="text-2xl font-extrabold tracking-wide">ABHIJEET RAO</h1>
          <div className="mt-2 text-sm text-muted-foreground">
            <div>Student ID: 10220E6147</div>
            <div>Class: X-B, Roll No. - 01</div>
          </div>
          <div className="mx-auto my-4 h-px w-full max-w-[95%] bg-border" />
          <Button onClick={handleDownload} disabled={downloading} variant="secondary" className="mx-auto gap-2">
            <Download className="size-4" /> {downloading ? "Downloading..." : "Download Report Card"}
          </Button>
        </div>
      </div>
    </div>
  );
}
