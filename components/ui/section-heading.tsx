import { Reveal } from "@/components/ui/motion";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  copy?: string;
};

export function SectionHeading({ eyebrow, title, copy }: SectionHeadingProps) {
  return (
    <Reveal className="mx-auto mb-12 max-w-4xl text-center md:mb-16">
      <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.32em] text-teal">{eyebrow}</p>
      <h2 className="font-display text-5xl leading-none text-white md:text-7xl">{title}</h2>
      {copy ? <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted md:text-lg">{copy}</p> : null}
    </Reveal>
  );
}
