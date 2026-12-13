import { Download } from "lucide-react";

import { Button, type ButtonProps } from "@/components/ui/button";
import { cvUrl } from "@/lib/portfolio-data";

export function DownloadCvButton({ className, size = "lg", variant = "outline" }: ButtonProps) {
  if (!cvUrl) {
    return (
      <Button
        className={className}
        size={size}
        variant={variant}
        disabled
        title="CV file coming soon"
      >
        <Download /> Download CV
      </Button>
    );
  }
  return (
    <Button asChild className={className} size={size} variant={variant}>
      <a href={cvUrl} download="Harith-Darwish-CV.pdf" target="_blank" rel="noreferrer">
        <Download /> Download CV
      </a>
    </Button>
  );
}
