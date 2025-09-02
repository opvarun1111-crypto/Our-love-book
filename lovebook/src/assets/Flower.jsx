export default function Flower({ size = 30, className = "" }) {
  const s = size;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={s}
      height={s}
      viewBox="0 0 64 64"
      fill="none"
      stroke="#16a34a"
      strokeWidth="2"
      className={className}
    >
      <circle cx="32" cy="32" r="6" fill="#fbbf24" stroke="none"/>
      <path d="M32 10c8 6 8 12 0 18c-8-6-8-12 0-18z" fill="none"/>
      <path d="M54 32c-6 8-12 8-18 0c6-8 12-8 18 0z" fill="none"/>
      <path d="M32 54c-8-6-8-12 0-18c8 6 8 12 0 18z" fill="none"/>
      <path d="M10 32c6-8 12-8 18 0c-6 8-12 8-18 0z" fill="none"/>
    </svg>
  );
}
