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
      {/* Background glow subtle */}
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}