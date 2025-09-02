export default function Sparkle({ size = 24, className = "" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#a855f7"
      strokeWidth="2"
      className={className}
    >
      <path d="M12 2l2.5 6L21 10.5l-6 2.5L12 21l-3-7.9L3 10.5l6.2-2z"/>
    </svg>
  );
}
