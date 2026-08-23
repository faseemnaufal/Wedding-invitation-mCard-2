export default function DecorativeElement({ position = "top" }) {
  // SVG or simple CSS decorative element
  return (
    <div className={`flex justify-center w-full py-8 opacity-50`}>
      <svg
        width="64"
        height="24"
        viewBox="0 0 64 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-primary"
      >
        <path
          d="M32 0C32 0 35 11 46 11C57 11 64 11 64 11C64 11 57 11 46 12C35 13 32 24 32 24C32 24 29 13 18 12C7 11 0 11 0 11C0 11 7 11 18 11C29 11 32 0 32 0Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
