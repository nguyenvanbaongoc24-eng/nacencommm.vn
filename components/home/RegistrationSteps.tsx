import Image from "next/image";
import { ClipboardList, ShieldCheck, Zap } from "lucide-react";

interface StepItem {
  step: string;
  title: string;
  desc: string;
}

interface RegistrationStepsData {
  title: string;
  subtitle: string;
  steps: StepItem[];
}

export function RegistrationSteps({ data }: { data: RegistrationStepsData }) {
  const getIcon = (index: number) => {
    switch (index) {
      case 0:
        return <ClipboardList className="h-6 w-6 text-accent-cyan" />;
      case 1:
        return <ShieldCheck className="h-6 w-6 text-accent-cyan" />;
      default:
        return <Zap className="h-6 w-6 text-accent-cyan" />;
    }
  };

  return (
    <section id="register-steps" className="section py-16 sm:py-20 lg:py-24 bg-navy text-white relative overflow-hidden">
      {/* Background Abstract Tech Wave (ba5e7bf5) & Glow */}
      <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden" aria-hidden="true">
        <picture>
          <source media="(max-width: 639px)" srcSet="/images/backgrounds/tech-wave-bg-390.webp" type="image/webp" />
          <source media="(max-width: 1023px)" srcSet="/images/backgrounds/tech-wave-bg-768.webp" type="image/webp" />
          <img
            src="/images/backgrounds/tech-wave-bg-1440.webp"
            alt=""
            loading="lazy"
            width={1440}
            height={810}
            className="w-full h-full object-cover object-center mix-blend-screen"
          />
        </picture>
        <div className="absolute inset-0 bg-navy/80" />
      </div>

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/20 blur-[120px] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="wrap mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full relative z-10" data-visual="registration-steps-flow">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-accent-cyan text-xs font-semibold font-mono border border-white/15">
            QUY TRÌNH THỦ TỤC CHUẨN MỰC
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            {data.title}
          </h2>
          <p className="text-base sm:text-lg text-navy-muted">
            {data.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {data.steps.map((item, index) => (
            <div
              key={index}
              className="relative flex flex-col rounded-2xl bg-white/5 p-8 border border-white/15 hover:border-accent-cyan/60 hover:bg-white/10 transition-all duration-200 backdrop-blur-xs"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="h-12 w-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/15">
                  {getIcon(index)}
                </div>
                <span aria-hidden="true" className="font-mono text-3xl font-extrabold text-accent-cyan">
                  {item.step}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-white mb-3">
                {item.title}
              </h3>

              <p className="text-sm text-navy-muted leading-relaxed">
                {item.desc}
              </p>

              {index === 2 && (
                <div className="mt-4 pt-3 border-t border-white/10">
                  <div className="relative aspect-video w-full rounded-lg overflow-hidden border border-white/15 bg-black/20">
                    <Image
                      src="/images/official/ca2-token-box-real-390.webp"
                      alt="Hộp và thiết bị USB Token CA2 chính thức"
                      width={390}
                      height={245}
                      className="w-full h-full object-cover object-center"
                    />
                    <span className="absolute bottom-1.5 right-1.5 text-[9px] font-mono px-1.5 py-0.5 rounded bg-black/60 text-white/90">
                      Ảnh thiết bị thực tế
                    </span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}