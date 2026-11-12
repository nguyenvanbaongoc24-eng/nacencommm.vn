import Link from "next/link";
import { PhoneCall, ArrowRight, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

interface ClosingCtaData {
  title: string;
  description: string;
  primaryCta: { text: string; href: string };
  secondaryCta: { text: string; href: string };
  hotlineNote: string;
}

export function ClosingCta({ data }: { data: ClosingCtaData }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white py-16 sm:py-24">
      {/* Background Subtle Gradient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-accent-cyan text-xs font-semibold backdrop-blur">
          <ShieldCheck className="h-4 w-4" />
          <span>BẢO MẬT & PHÁP LÝ TOÀN DIỆN CHO DOANH NGHIỆP</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white max-w-3xl mx-auto leading-tight">
          {data.title}
        </h2>

        <p className="text-base sm:text-lg text-navy-muted max-w-2xl mx-auto leading-relaxed">
          {data.description}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <Link
            href={data.primaryCta.href}
            className={buttonVariants({
              size: "lg",
              className: "w-full sm:w-auto bg-primary hover:bg-primary-hover text-white text-base font-bold px-8 py-3.5 rounded-lg shadow-lg hover:shadow-primary/50 transition-all inline-flex items-center gap-2 justify-center",
            })}
          >
            <span>{data.primaryCta.text}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <a
            href={data.secondaryCta.href}
            className={buttonVariants({
              variant: "outline",
              size: "lg",
              className: "w-full sm:w-auto border-white/20 bg-white/5 hover:bg-white/10 text-white text-base font-semibold px-8 py-3.5 rounded-lg inline-flex items-center gap-2 justify-center",
            })}
          >
            <PhoneCall className="h-4 w-4 text-accent-cyan" />
            <span>{data.secondaryCta.text}</span>
          </a>
        </div>

        <p className="text-xs text-navy-muted/70 pt-2 font-medium">
          {data.hotlineNote}
        </p>
      </div>
    </section>
  );
}
