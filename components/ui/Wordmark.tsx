interface WordmarkProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
};

export function Wordmark({ className = "", size = "md" }: WordmarkProps) {
  return (
    <span
      className={`font-serif uppercase tracking-tight ${sizeClasses[size]} ${className}`}
    >
      The Relationship Company
    </span>
  );
}
