export default function SoundWave({ className = '' }: { className?: string }) {
  const heights = [12, 24, 16, 32, 20, 38, 14, 28, 18, 34, 22, 12, 26, 16, 30, 14];
  return (
    <div className={`flex items-end gap-1 h-10 ${className}`} aria-hidden="true">
      {heights.map((h, i) => (
        <span
          key={i}
          className="w-1 bg-[#D97745]/70 rounded-full animate-pulse"
          style={{
            height: `${h}px`,
            animationDelay: `${i * 0.12}s`,
            animationDuration: '1.8s',
          }}
        />
      ))}
    </div>
  );
}
