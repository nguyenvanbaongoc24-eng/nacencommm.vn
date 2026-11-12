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
        return <ClipboardList className="h-6 w-6 text-primary" />;
      case 1:
        return <ShieldCheck className="h-6 w-6 text-primary" />;
      default:
        return <Zap className="h-6 w-6 text-primary" />;
    }
  };

  return (
    <section id="register-steps" className="py-16 sm:py-20 bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
            {data.title}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            {data.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {data.steps.map((item, index) => (
            <div
              key={index}
              className="relative flex flex-col rounded-2xl bg-card p-8 border border-border hover:border-primary/40 hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="h-12 w-12 rounded-xl bg-primary-50 flex items-center justify-center">
                  {getIcon(index)}
                </div>
                <span aria-hidden="true" className="font-mono text-3xl font-extrabold text-primary-600">
                  {item.step}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-3">
                {item.title}
              </h3>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
