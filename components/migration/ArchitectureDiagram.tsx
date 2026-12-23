import type { LucideIcon } from "lucide-react";

export type DiagramStep = {
  label: string;
  detail: string;
  icon: LucideIcon;
};

/** The route an app takes, drawn as the circuit line from the WEBSRC logo. */
export default function ArchitectureDiagram({
  steps,
  footer = "Zero data loss target, with a minimal downtime cutover.",
}: {
  steps: DiagramStep[];
  footer?: string;
}) {
  return (
    <div aria-label="Service architecture flow">
      <ol className="trace">
        {steps.map((step, index) => (
          <li key={`${step.label}-${index}`}>
            <p className="heading-sm text-ink">{step.label}</p>
            <p className="mt-1 text-body">{step.detail}</p>
          </li>
        ))}
      </ol>
      <p className="mt-8 font-semibold text-ink">{footer}</p>
    </div>
  );
}
