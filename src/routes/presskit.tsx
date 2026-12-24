import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Copy, Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { businessInfo } from "@/lib/business-info";

export const Route = createFileRoute("/presskit")({
  head: () => ({
    meta: [
      { title: "Press kit y logotipos · Jardiper SC" },
      {
        name: "description",
        content:
          "Descarga los logotipos de Jardiper en SVG y PNG: color, blanco para fondo oscuro, borde blanco, negro y verde, con o sin lema.",
      },
      { property: "og:title", content: "Press kit y logotipos · Jardiper SC" },
      {
        property: "og:description",
        content:
          "Logotipos oficiales de Jardiper en SVG y PNG (color, negro, blanco y verde) y guía rápida de colores.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://jardiper.es/presskit" }],
  }),
  component: PresskitPage,
});

interface LogoVariant {
  id: string;
  title: string;
  usage: string;
  darkSurface: boolean;
  svg: string;
  png: string;
  pngSmall?: string;
}

const LOGO_VARIANTS: LogoVariant[] = [
  {
    id: "color",
    title: "Principal (color)",
    usage: "Versión preferente sobre fondos blancos o claros.",
    darkSurface: false,
    svg: "/media/presskit/jardiper-logo-color.svg",
    png: "/media/presskit/jardiper-logo-color.png",
    pngSmall: "/media/presskit/jardiper-logo-color-600w.png",
  },
  {
    id: "oscuro",
    title: "Blanco para fondo oscuro",
    usage: "Opción preferente sobre fondos oscuros: todo el logotipo en blanco, sin color.",
    darkSurface: true,
    svg: "/media/presskit/jardiper-logo-oscuro.svg",
    png: "/media/presskit/jardiper-logo-oscuro.png",
  },
  {
    id: "borde-blanco",
    title: "Color con borde blanco",
    usage: "Segunda opción para fotografías y fondos oscuros: verde y negro con contorno blanco.",
    darkSurface: true,
    svg: "/media/presskit/jardiper-logo-borde-blanco.svg",
    png: "/media/presskit/jardiper-logo-borde-blanco.png",
  },
  {
    id: "negro",
    title: "Monocromo negro",
    usage: "Impresión a una tinta, sellos, facturas y documentos en blanco y negro.",
    darkSurface: false,
    svg: "/media/presskit/jardiper-logo-negro.svg",
    png: "/media/presskit/jardiper-logo-negro.png",
  },
  {
    id: "blanco",
    title: "Monocromo blanco",
    usage: "Marca de agua o aplicación a una tinta sobre fondos oscuros o de color.",
    darkSurface: true,
    svg: "/media/presskit/jardiper-logo-blanco.svg",
    png: "/media/presskit/jardiper-logo-blanco.png",
  },
  {
    id: "verde",
    title: "Monocromo verde",
    usage: "Aplicaciones corporativas en un solo tono sobre fondos claros.",
    darkSurface: false,
    svg: "/media/presskit/jardiper-logo-verde.svg",
    png: "/media/presskit/jardiper-logo-verde.png",
  },
];

const BRAND_COLORS = [
  { name: "Verde Jardiper", hex: "#227E3A", rgb: "34, 126, 58", role: "Marca principal («Jardi»)" },
  { name: "Negro", hex: "#000000", rgb: "0, 0, 0", role: "Texto de marca sobre claro («per»)" },
  { name: "Blanco", hex: "#FFFFFF", rgb: "255, 255, 255", role: "Texto de marca sobre oscuro" },
];

function PresskitPage() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [withTagline, setWithTagline] = useState(false);

  function copyHex(hex: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex((curr) => (curr === hex ? null : curr)), 1800);
    }
  }

  return (
    <div className="container-page py-16 md:py-24 space-y-16">
      <header className="max-w-3xl space-y-5">
        <p className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Identidad visual</p>
        <h1 className="font-serif text-4xl md:text-5xl text-foreground">Press kit · Jardiper</h1>
        <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
          Recursos oficiales de marca de {businessInfo.legalName} para prensa, colaboradores, eventos y
          cartelería. Todos los archivos SVG están trazados en curvas vectoriales (sin depender de
          fuentes instaladas) y los PNG tienen fondo transparente en alta resolución (1600 px de ancho).
        </p>
        <div className="pt-2">
          <Button asChild size="lg" className="gap-2 w-full sm:w-auto whitespace-normal h-auto py-2.5 text-center">
            <a href="/media/presskit/jardiper-presskit-logos.zip" download>
              <Download className="h-4 w-4" />
              Descargar pack completo (ZIP)
            </a>
          </Button>
        </div>
      </header>

      <section className="space-y-6">
        <h2 className="font-serif text-2xl md:text-3xl text-foreground">Logotipos</h2>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Presentación del logotipo">
          <Button variant={withTagline ? "outline" : "default"} aria-pressed={!withTagline} onClick={() => setWithTagline(false)}>Sin lema</Button>
          <Button variant={withTagline ? "default" : "outline"} aria-pressed={withTagline} onClick={() => setWithTagline(true)}>Con lema</Button>
        </div>
        <p className="text-sm text-muted-foreground">Todas las versiones están disponibles con o sin «Jardinería · Viveros · Medio Ambiente».</p>
        <div className="grid gap-6 md:grid-cols-2">
          {LOGO_VARIANTS.map((variant) => {
            const v = withTagline ? {
              ...variant,
              svg: variant.svg.replace(".svg", "-con-lema.svg"),
              png: variant.png.replace(".png", "-con-lema.png"),
              pngSmall: undefined,
            } : variant;
            return (
            <article key={v.id} className="rounded-2xl border border-border/60 bg-card overflow-hidden flex flex-col">
              <div
                className={
                  v.darkSurface
                    ? "bg-foreground px-8 py-12 flex items-center justify-center min-h-44"
                    : "bg-background px-8 py-12 flex items-center justify-center min-h-44 border-b border-border/40"
                }
              >
                <img src={v.svg} alt={`Logotipo de Jardiper — ${v.title}${withTagline ? " con lema" : ""}`} width={3552} height={withTagline ? 1420 : 1079} loading="lazy" className="h-24 md:h-28 w-full max-w-full object-contain" />
              </div>
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <h3 className="font-serif text-xl text-foreground">{v.title}</h3>
                  <p className="text-sm text-muted-foreground">{v.usage}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button asChild variant="default" size="sm" className="gap-1.5">
                    <a href={v.svg} download>
                      <Download className="h-3.5 w-3.5" /> SVG
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="sm" className="gap-1.5">
                    <a href={v.png} download>
                      <Download className="h-3.5 w-3.5" /> PNG 1600 px
                    </a>
                  </Button>
                  {v.pngSmall && (
                    <Button asChild variant="outline" size="sm" className="gap-1.5">
                      <a href={v.pngSmall} download>
                        <Download className="h-3.5 w-3.5" /> PNG 600 px
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </article>
            );
          })}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="font-serif text-2xl md:text-3xl text-foreground">Colores corporativos</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {BRAND_COLORS.map((color) => (
            <div key={color.hex} className="rounded-2xl border border-border/60 bg-card overflow-hidden">
              <div className="h-24 border-b border-border/40" style={{ backgroundColor: color.hex }} />
              <div className="p-5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-medium text-foreground">{color.name}</h3>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-7 px-2 text-xs gap-1"
                    onClick={() => copyHex(color.hex)}
                    aria-label={`Copiar código ${color.hex}`}
                  >
                    {copiedHex === color.hex ? <Check className="h-3.5 w-3.5 text-primary" /> : <Copy className="h-3.5 w-3.5" />}
                    {color.hex}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">RGB: {color.rgb}</p>
                <p className="text-xs text-muted-foreground">{color.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-2 pt-4 border-t border-border/60">
        <div className="space-y-3">
          <h2 className="font-serif text-2xl text-foreground">Recomendaciones de uso</h2>
          <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">
            <li>Mantén siempre las proporciones originales del logotipo sin estirarlo ni rotarlo.</li>
            <li>Usa el archivo SVG para imprenta, rotulación, carteles y web siempre que sea posible.</li>
            <li>Deja un margen libre alrededor del logotipo equivalente al menos a la altura de la letra «i».</li>
            <li>Elige la versión de fondo oscuro o blanco cuando se aplique sobre fotografía o color intenso.</li>
          </ul>
        </div>
        <div className="space-y-3">
          <h2 className="font-serif text-2xl text-foreground">Contacto de prensa y marca</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Si necesitas otro formato, fotografías del vivero en alta resolución o confirmar un uso
            específico del logotipo de {businessInfo.legalName}, escríbenos o visita nuestra{" "}
            <Link to="/contacto" className="text-primary hover:underline">página de contacto</Link>.
          </p>
          <Button asChild variant="outline" size="sm" className="gap-2">
            <a href={`mailto:${businessInfo.email}`}>
              <Mail className="h-4 w-4" />
              {businessInfo.email}
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
}