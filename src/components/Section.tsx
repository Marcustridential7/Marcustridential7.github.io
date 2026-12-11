import type { ReactNode } from "react";

type Props = { id: string; label: string; title: string; className?: string; children: ReactNode };

export default function Section({ id, label, title, className, children }: Props) {
  return (
    <section id={id} className={className}>
      <div className="wrap">
        <div className="label">{label}</div>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}
