interface OrbitingTextProps {
  items: string[];
  radius?: number;
  duration?: number;
}

export default function OrbitingText({ items, radius = 100, duration = 20 }: OrbitingTextProps) {
  return (
    <div className="relative mx-auto" style={{ width: radius * 2 + 60, height: radius * 2 + 60 }}>
      {/* Center dot */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-foreground" />
      {/* Orbit ring */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border"
        style={{ width: radius * 2, height: radius * 2 }}
      />
      {items.map((item, i) => (
        <div
          key={item}
          className="orbit-item left-1/2 top-1/2 -ml-[40px] -mt-[14px]"
          style={{
            "--orbit-radius": `${radius}px`,
            "--orbit-duration": `${duration}s`,
            animationDelay: `${(i / items.length) * -duration}s`,
          } as React.CSSProperties}
        >
          <span className="whitespace-nowrap rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-card-foreground shadow-sm">
            {item}
          </span>
        </div>
      ))}
    </div>
  );
}
