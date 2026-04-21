export default function SectionWrapper({ children }: { children: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden py-24">
      {children}
    </section>
  );
}