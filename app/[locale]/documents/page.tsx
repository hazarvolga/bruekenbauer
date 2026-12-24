import { TechnicalButtonGroup } from "@/components/layout/TechnicalButtonGroup";
import { PageShell } from "@/components/motion/MotionProvider";
import { normalizeLocale } from "@/data/localizedContent";
import { documents } from "@/data/products";
import { setRequestLocale } from "next-intl/server";

const copy = {
  en: {
    label: "Downloadable documents",
    title: "Documents",
    revision: "Revision",
    fileSize: "File Size",
    publicationDate: "Publication Date",
    status: "Status",
    download: "Download PDF",
    view: "View PDF",
    docs: {
      "BR-BRO-2026": {
        title: "BRÜCKENBAUER PRODUCT PORTFOLIO BROCHURE 2026",
        type: "Portfolio",
        status: "Active",
        description:
          "An overview of our product portfolio, featuring temperature, pressure and flow sensors, current and position sensors, power management solutions, passive components, electromagnetic compatibility (EMC) products, electromechanical components and acoustic solutions.",
      },
      "BR-PORT-2026": {
        title: "Component Portfolio 2026",
        type: "Portfolio",
        status: "Active",
        description:
          "Comprehensive catalog of active component groups, temperature sensors, electromechanical adapters, and acoustics.",
      },
      "BR-PWR-2026": {
        title: "Power Management Portfolio",
        type: "Portfolio",
        status: "Active",
        description:
          "Detailed technical documentation for advanced IGBT, SiC MOSFET, power rectifiers, and high-frequency power supplies.",
      },
      "BR-COMP-2026": {
        title: "Company Profile 2026",
        type: "Company",
        status: "Active",
        description:
          "Overview of corporate engineering philosophy, Swiss distribution precision, and strategic partnership models.",
      },
      "PML-CS-2026": {
        title: "PML Standard Current Sensors Portfolio 2026",
        type: "Portfolio",
        status: "Active",
        description:
          "Selection guide to six PML standard current sensor families with circular and rectangular apertures for electric mobility, industrial automation, and energy systems.",
      },
    },
  },
  de: {
    label: "Herunterladbare Dokumente",
    title: "Dokumente",
    revision: "Revision",
    fileSize: "Dateigröße",
    publicationDate: "Veröffentlichungsdatum",
    status: "Status",
    download: "PDF herunterladen",
    view: "PDF ansehen",
    docs: {
      "BR-BRO-2026": {
        title: "BRÜCKENBAUER Produktportfolio 2026 – Broschüre",
        type: "Portfolio",
        status: "Aktiv",
        description:
          "Ein Überblick über unser Produktportfolio mit Temperatur-, Druck- und Durchflusssensoren, Strom- und Positionssensoren, Lösungen für das Leistungsmanagement, passiven Bauelementen, Produkten für die elektromagnetische Verträglichkeit (EMV), elektromechanischen Komponenten und Akustiklösungen.",
      },
      "BR-PORT-2026": {
        title: "Komponentenportfolio 2026",
        type: "Portfolio",
        status: "Aktiv",
        description:
          "Umfassender Katalog aktiver Komponentengruppen, Temperatursensoren, elektromechanischer Adapter und Akustik.",
      },
      "BR-PWR-2026": {
        title: "Leistungsmanagement-Portfolio",
        type: "Portfolio",
        status: "Aktiv",
        description:
          "Technische Dokumentation zu IGBT, SiC-MOSFETs, Leistungsgleichrichtern und Hochfrequenz-Netzteilen.",
      },
      "BR-COMP-2026": {
        title: "Unternehmensprofil 2026",
        type: "Unternehmen",
        status: "Aktiv",
        description:
          "Überblick über Engineering-Philosophie, Schweizer Distributionspräzision und strategische Partnerschaftsmodelle.",
      },
      "PML-CS-2026": {
        title: "Portfolio der PML-Standardstromsensoren 2026",
        type: "Portfolio",
        status: "Aktiv",
        description:
          "Auswahlleitfaden zu sechs PML-Standardstromsensorfamilien mit runden und rechteckigen Öffnungen für Elektromobilität, Industrieautomation und Energiesysteme.",
      },
    },
  },
  fr: {
    label: "Documents téléchargeables",
    title: "Documents",
    revision: "Révision",
    fileSize: "Taille du fichier",
    publicationDate: "Date de publication",
    status: "Statut",
    download: "Télécharger PDF",
    view: "Voir le PDF",
    docs: {
      "BR-BRO-2026": {
        title: "Brochure du portefeuille de produits BRÜCKENBAUER 2026",
        type: "Portfolio",
        status: "Actif",
        description:
          "Un aperçu de notre gamme de produits comprenant des capteurs de température, de pression, de débit, de courant et de position, des solutions de gestion de l’énergie, des composants passifs, des produits de compatibilité électromagnétique (CEM), des composants électromécaniques et des solutions acoustiques.",
      },
      "BR-PORT-2026": {
        title: "Portefeuille composants 2026",
        type: "Portfolio",
        status: "Actif",
        description:
          "Catalogue complet des groupes de composants actifs, capteurs de température, adaptateurs électromécaniques et acoustique.",
      },
      "BR-PWR-2026": {
        title: "Portefeuille de gestion de puissance",
        type: "Portfolio",
        status: "Actif",
        description:
          "Documentation technique pour IGBT, MOSFET SiC, redresseurs de puissance et alimentations haute fréquence.",
      },
      "BR-COMP-2026": {
        title: "Profil d'entreprise 2026",
        type: "Entreprise",
        status: "Actif",
        description:
          "Présentation de la philosophie d'ingénierie, de la précision suisse de distribution et des modèles de partenariat stratégique.",
      },
      "PML-CS-2026": {
        title: "Portefeuille de capteurs de courant standard PML 2026",
        type: "Portfolio",
        status: "Actif",
        description:
          "Guide de sélection de six familles de capteurs de courant standard PML à ouverture circulaire ou rectangulaire pour la mobilité électrique, l’automatisation industrielle et les systèmes énergétiques.",
      },
    },
  },
};

export default async function DocumentsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const localized = copy[normalizeLocale(locale)];

  return (
    <PageShell className="min-h-screen px-margin-mobile pb-12 pt-32 md:ml-20 md:px-margin-desktop">
      <div className="mx-auto w-full max-w-[1600px]">
        <span className="font-mono text-label-xs uppercase tracking-[0.18em] text-warning-red">
          {localized.label}
        </span>
        <h1 className="mt-5 font-mono text-headline-lg-mobile uppercase text-industrial-silver sm:text-headline-lg md:text-display-xl">
          {localized.title}
        </h1>
        <div className="mt-10 grid gap-gutter md:grid-cols-2 lg:grid-cols-3">
          {documents.map((doc) => {
            const docCopy = localized.docs[doc.id as keyof typeof localized.docs];

            return (
              <article
                key={doc.id}
                id={doc.id}
                className="reticle-corners relative flex min-h-[430px] min-w-0 scroll-mt-24 flex-col border border-graphite-muted bg-surface-container-low/50 p-7 transition-colors hover:border-warning-red"
              >
                <div className="font-mono text-label-xs uppercase tracking-[0.18em] text-warning-red">
                  {docCopy.type}
                </div>
                <h2 className="mt-8 max-w-xs break-words font-mono text-technical-md uppercase text-on-surface">
                  {docCopy.title}
                </h2>
                <p className="mt-4 max-w-sm break-words border-t border-graphite-muted pt-4 font-mono text-data-sm uppercase leading-relaxed text-on-surface-variant">
                  {docCopy.description}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-graphite-muted/40 pt-4 font-mono text-[10px] uppercase text-outline">
                  {doc.revision ? (
                    <div className="min-h-11">
                      <span className="block text-[8px] leading-snug tracking-wider text-outline/60">
                        {localized.revision}
                      </span>
                      <span className="font-semibold text-industrial-silver">{doc.revision}</span>
                    </div>
                  ) : null}
                  <div className="min-h-11">
                    <span className="block text-[8px] leading-snug tracking-wider text-outline/60">
                      {localized.fileSize}
                    </span>
                    <span className="font-semibold text-industrial-silver">{doc.fileSize}</span>
                  </div>
                  <div className="min-h-11">
                    <span className="block text-[8px] leading-snug tracking-wider text-outline/60">
                      {localized.publicationDate}
                    </span>
                    <span className="font-semibold text-industrial-silver">{doc.issueDate}</span>
                  </div>
                  <div className="min-h-11">
                    <span className="block text-[8px] leading-snug tracking-wider text-outline/60">
                      {localized.status}
                    </span>
                    <span className="font-semibold text-warning-red">{docCopy.status}</span>
                  </div>
                </div>

                {"downloadHref" in doc && doc.downloadHref ? (
                  <TechnicalButtonGroup className="mt-auto">
                    {doc.preview ? (
                      <a
                        href={doc.downloadHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex justify-center border border-outline px-4 py-3 text-center font-mono text-label-xs uppercase tracking-widest text-industrial-silver transition-colors hover:border-industrial-silver active:bg-graphite-muted motion-reduce:transition-none"
                      >
                        {localized.view}
                      </a>
                    ) : null}
                    <a
                      href={doc.downloadHref}
                      download
                      className="mt-auto inline-flex w-full justify-center border border-warning-red bg-warning-red px-5 py-3 text-center font-mono text-label-xs uppercase tracking-[0.14em] text-primary-container transition-colors hover:bg-transparent hover:text-warning-red"
                    >
                      {localized.download}
                    </a>
                  </TechnicalButtonGroup>
                ) : null}
                <div className="mt-4 border-t border-graphite-muted pt-4 font-mono text-data-sm uppercase text-outline">
                  <span>{doc.id}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
