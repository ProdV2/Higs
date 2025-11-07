interface AccentBarProps {
  color: string;
  className?: string;
}

export default function AccentBar({ color, className = "" }: AccentBarProps) {
  return (
    <div
      className={`accent-bar ${className}`}
      style={{ backgroundColor: color }}
    />
  );
}
