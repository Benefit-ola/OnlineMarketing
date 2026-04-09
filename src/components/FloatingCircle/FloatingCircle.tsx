export default function FloatingCircle({ className }: { className: string }) {
  return (
    <div className={`absolute rounded-full border border-gray-400/40 z-[1] ${className}`} />
  );
}