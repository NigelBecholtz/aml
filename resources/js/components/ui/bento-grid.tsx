import { ReactNode } from "react";
import { Link } from "@inertiajs/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const BentoGrid = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "grid w-full auto-rows-[22rem] grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
        className,
      )}
    >
      {children}
    </div>
  );
};

const BentoCard = ({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta,
  detailsTitle,
  detailsDescription,
  detailsItems,
  detailsImage,
  detailsCtaText,
  detailsCtaLink,
}: {
  name: string;
  className?: string;
  background?: ReactNode;
  Icon?: any;
  description: string;
  href?: string;
  cta?: string;
  detailsTitle?: string;
  detailsDescription?: string;
  detailsItems?: string[];
  detailsImage?: string;
  detailsCtaText?: string;
  detailsCtaLink?: string;
}) => {
  const highlights = Array.isArray(detailsItems) ? detailsItems : [];

  return (
    <Dialog>
      <div
        key={name}
        className={cn(
          "group relative col-span-1 flex flex-col justify-between overflow-hidden rounded-xl border border-border/40 bg-background/95 p-6 shadow-sm shadow-black/5",
          "transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/10",
          className,
        )}
      >
        {background && <div>{background}</div>}
        <div className="pointer-events-none z-10 flex transform-gpu flex-col gap-2 transition-all duration-300 group-hover:-translate-y-1">
          {Icon && (
            <Icon className="h-12 w-12 text-primary transition-transform duration-300 group-hover:scale-90" />
          )}
          <div>
            <h3 className="text-xl font-semibold text-foreground">
              {name}
            </h3>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between text-sm text-muted-foreground">
          <DialogTrigger asChild>
            <Button variant="ghost" size="sm" className="px-0 text-primary underline">
              {cta || 'Learn more'}
            </Button>
          </DialogTrigger>
          <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>

      <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-3xl [&>button:last-child]:top-4">
        <DialogHeader className="contents space-y-0 text-left">
          <DialogTitle className="border-b border-border bg-gradient-to-r from-primary/10 via-background to-background px-6 py-4 text-base font-semibold tracking-tight text-foreground">
            {detailsTitle || name}
          </DialogTitle>
          <div className="overflow-y-auto">
            <DialogDescription asChild>
              <div className="px-6 py-5 space-y-6 text-base leading-relaxed">
                <p className="text-muted-foreground">
                  {detailsDescription || description}
                </p>

                <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
                  {detailsImage ? (
                    <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-muted/20">
                      <img
                        src={detailsImage}
                        alt={detailsTitle || name}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                    </div>
                  ) : null}

                  <div
                    className={cn(
                      "space-y-3 rounded-2xl border border-border/40 bg-background/60 p-4 shadow-inner",
                      !detailsImage && "lg:col-span-2"
                    )}
                  >
                    {highlights.length > 0 ? (
                      highlights.map((item, idx) => (
                        <div key={`${item}-${idx}`} className="flex items-start gap-3 rounded-lg border border-border/30 bg-background/60 p-3 shadow-sm">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary" />
                          <p className="text-sm text-foreground">{item}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        Configure highlights inside the admin panel to showcase what makes this capability unique.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </DialogDescription>

            <DialogFooter className="px-6 pb-6 sm:justify-start">
              <DialogClose asChild>
                <Button variant="outline">Close</Button>
              </DialogClose>
            </DialogFooter>
          </div>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};

export { BentoCard, BentoGrid };

