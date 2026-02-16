import FadeIn from "./fadein";

export default function SectionTitle({ title }: { title: string }) {
  return (
    <FadeIn>
    <h2 className="text-3xl md:text-4xl font-semibold mb-12 tracking-tight">
      {title}
    </h2>
    </FadeIn>
  );
}
