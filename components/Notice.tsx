interface NoticeProps {
  children: React.ReactNode;
  type?: "default" | "warning";
  className?: string;
}

export default function Notice({
  children,
  type = "default",
  className = "",
}: NoticeProps) {
  return (
    <div
      className={`${
        type === "warning" ? "warning-notice" : "notice"
      } ${className}`}
    >
      {children}
    </div>
  );
}
