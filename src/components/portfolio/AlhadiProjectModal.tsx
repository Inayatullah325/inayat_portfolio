import { useEffect, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Github,
  Layers,
  PackageCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { ALHADI_CARGO_PROJECT } from "./alhadi-cargo-data";

interface AlhadiProjectModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AlhadiProjectModal({ open, onOpenChange }: AlhadiProjectModalProps) {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [activeSlide, setActiveSlide] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const project = ALHADI_CARGO_PROJECT;

  useEffect(() => {
    if (!carouselApi) return;
    const onSelect = () => {
      setActiveSlide(carouselApi.selectedScrollSnap());
      setCanPrev(carouselApi.canScrollPrev());
      setCanNext(carouselApi.canScrollNext());
    };
    onSelect();
    carouselApi.on("reInit", onSelect);
    carouselApi.on("select", onSelect);
    return () => {
      carouselApi.off("reInit", onSelect);
      carouselApi.off("select", onSelect);
    };
  }, [carouselApi]);

  const currentScreen = project.gallery[activeSlide] ?? project.gallery[0];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] w-[calc(100vw-1.5rem)] max-w-4xl overflow-x-hidden overflow-y-auto rounded-3xl border-border bg-card/95 p-5 shadow-2xl backdrop-blur-xl sm:p-8">
        <DialogHeader className="pr-8 text-left">
          <div className="flex flex-wrap items-center gap-4">
            <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-2xl border border-border bg-white p-1.5 shadow-sm">
              <img
                src={project.logo}
                alt="Alhadi Cargo official logo"
                width={56}
                height={56}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="min-w-0 flex-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                <Smartphone className="h-3.5 w-3.5" />
                {project.category}
              </span>
              <DialogTitle className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                {project.name}
              </DialogTitle>
            </div>
          </div>
          <DialogDescription className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {project.fullDescription}
          </DialogDescription>
        </DialogHeader>

        {/* Shipment Status Workflow */}
        <div className="mt-2 rounded-2xl border border-border bg-card/60 p-4">
          <p className="flex items-center gap-2 font-display text-xs font-semibold tracking-wider text-primary uppercase">
            <PackageCheck className="h-4 w-4" />
            Shipment Tracking Lifecycle (Bahrain → Pakistan)
          </p>
          <ol className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {project.shipmentStatuses.map((stage, idx) => (
              <li
                key={stage}
                className="flex items-center gap-2 rounded-xl border border-border bg-background/80 px-3 py-2 text-xs font-medium"
              >
                <span className="brand-gradient grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] font-bold text-primary-foreground">
                  {idx + 1}
                </span>
                <span className="truncate">{stage}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* UI Design Screens Gallery */}
        <section aria-label="UI Design Screens Gallery" className="mt-2 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-base font-semibold sm:text-lg">
                  App UI Gallery
                </h3>
                <span className="rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-semibold text-accent-foreground">
                  UI Design Screens
                </span>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Stitch UI design screens representing the mobile app flows ({activeSlide + 1} of{" "}
                {project.gallery.length}).
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => carouselApi?.scrollPrev()}
                disabled={!canPrev}
                aria-label="Previous screen"
                className="grid h-9 w-9 place-items-center rounded-xl border border-border bg-background/80 text-foreground transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => carouselApi?.scrollNext()}
                disabled={!canNext}
                aria-label="Next screen"
                className="grid h-9 w-9 place-items-center rounded-xl border border-border bg-background/80 text-foreground transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-3 rounded-2xl border border-border bg-muted/40 p-4 sm:p-6">
            <Carousel
              setApi={setCarouselApi}
              opts={{ align: "center", loop: false }}
              className="w-full"
            >
              <CarouselContent>
                {project.gallery.map((screen) => (
                  <CarouselItem key={screen.id}>
                    <div className="flex flex-col items-center">
                      <div className="overflow-hidden rounded-[1.5rem] border border-border bg-white p-1.5 shadow-md">
                        <img
                          src={screen.image}
                          alt={`${project.name} — ${screen.title} UI design screen`}
                          loading="lazy"
                          className="max-h-[360px] w-auto rounded-[1.15rem] object-contain sm:max-h-[420px]"
                        />
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>

            {currentScreen && (
              <div className="mt-4 text-center">
                <p className="font-display text-sm font-semibold">{currentScreen.title}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{currentScreen.caption}</p>
              </div>
            )}

            {/* Thumbnail Strip */}
            <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
              {project.gallery.map((screen, index) => {
                const isActive = index === activeSlide;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    onClick={() => carouselApi?.scrollTo(index)}
                    className={`group flex shrink-0 flex-col items-center gap-1 rounded-xl border p-1.5 transition-all ${
                      isActive
                        ? "border-primary bg-accent/70 shadow-sm"
                        : "border-border bg-background/70 opacity-75 hover:opacity-100"
                    }`}
                    aria-label={`View ${screen.title}`}
                    aria-current={isActive ? "true" : undefined}
                  >
                    <img
                      src={screen.image}
                      alt=""
                      loading="lazy"
                      className="h-16 w-9 rounded-lg object-cover object-top"
                    />
                    <span className="max-w-[72px] truncate text-[10px] font-medium">
                      {screen.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="mt-2">
          <h3 className="flex items-center gap-2 font-display text-base font-semibold sm:text-lg">
            <Sparkles className="h-4 w-4 text-primary" />
            Key Features
          </h3>
          <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {project.keyFeatures.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 rounded-2xl border border-border bg-card/60 p-3.5 text-xs leading-relaxed text-muted-foreground sm:text-sm"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Full Technology Stack */}
        <section className="mt-2">
          <h3 className="flex items-center gap-2 font-display text-base font-semibold sm:text-lg">
            <Layers className="h-4 w-4 text-primary" />
            Technology Stack
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-full bg-accent px-3 py-1.5 text-xs font-medium text-accent-foreground"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>

        {/* Footer Actions */}
        <div className="mt-3 flex flex-col gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="inline-flex items-center justify-center rounded-xl border border-border px-4 py-2.5 text-xs font-semibold transition-colors hover:bg-accent"
          >
            Close
          </button>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="brand-gradient inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-primary-foreground"
          >
            <Github className="h-4 w-4" /> View Source on GitHub
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}
